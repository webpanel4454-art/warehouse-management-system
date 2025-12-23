import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { Operation, Good, Location } from '../../types';
import OperationModal from '../modals/OperationModal';

interface OperationsProps {
  operations: Operation[];
  goods: Good[];
  locations: Location[];
  onUpdateOperations: (operations: Operation[]) => void;
  onUpdateGoods: (goods: Good[]) => void;
  onUpdateLocations: (locations: Location[]) => void;
}

const Operations: React.FC<OperationsProps> = ({
  operations,
  goods,
  locations,
  onUpdateOperations,
  onUpdateGoods,
  onUpdateLocations
}) => {
  const [showModal, setShowModal] = useState(false);
  const [operationType, setOperationType] = useState<'income' | 'outcome' | 'move'>('income');
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [notesOperation, setNotesOperation] = useState<Operation | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredOperations = operations.filter(op => op.document.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleOpenModal = (type: 'income' | 'outcome' | 'move') => {
    setOperationType(type);
    setShowModal(true);
  };

  const handleSaveOperation = (operation: Omit<Operation, 'id' | 'status'>) => {
    const newOperation: Operation = {
      ...operation,
      id: operations.length > 0 ? Math.max(...operations.map(o => o.id)) + 1 : 1,
      status: 'completed'
    };

    
    const goodIndex = goods.findIndex(g => g.id === operation.goodId);
    const locationIndex = locations.findIndex(l => l.id === operation.locationId);

    if (goodIndex !== -1) {
      if (operation.type === 'income') {
        goods[goodIndex] = { ...goods[goodIndex], quantity: goods[goodIndex].quantity + operation.quantity };
      } else if (operation.type === 'outcome') {
        if (goods[goodIndex].quantity >= operation.quantity) {
          goods[goodIndex] = { ...goods[goodIndex], quantity: goods[goodIndex].quantity - operation.quantity };
        } else {
          toast.error('Недостаточно товара на складе!');
          return;
        }
      }
    }

    if (locationIndex !== -1) {
      const good = goods[goodIndex];
      if (operation.type === 'income') {
        locations[locationIndex] = { ...locations[locationIndex], currentGood: good.name, currentQuantity: locations[locationIndex].currentQuantity + operation.quantity, status: 'active' };
      } else if (operation.type === 'outcome') {
        const newQuantity = locations[locationIndex].currentQuantity - operation.quantity;
        if (newQuantity <= 0) {
          locations[locationIndex] = { ...locations[locationIndex], currentGood: '', currentQuantity: 0, status: 'empty' };
        } else {
          locations[locationIndex] = { ...locations[locationIndex], currentQuantity: newQuantity };
        }
      }
    }

    onUpdateGoods([...goods]);
    onUpdateLocations([...locations]);
    onUpdateOperations([...operations, newOperation]);
    toast.success('Операция успешно выполнена');
    setShowModal(false);
  };

  const handleShowNotes = (operation: Operation) => {
    setNotesOperation(operation);
    setShowNotesModal(true);
  };

  const getGoodById = (id: number) => goods.find(g => g.id === id);
  const getLocationById = (id: number) => locations.find(l => l.id === id);

  return (
    <>
      <div id="operations" className="tab-content active">
        <div className="page-header">
          <h2><i className="fas fa-exchange-alt"></i> Складские операции</h2>
          <div className="operation-buttons">
            <button className="btn btn-success" onClick={() => handleOpenModal('income')}>
              <i className="fas fa-arrow-down"></i> Приход
            </button>
            <button className="btn btn-danger" onClick={() => handleOpenModal('outcome')}>
              <i className="fas fa-arrow-up"></i> Расход
            </button>
            <button className="btn btn-warning" onClick={() => handleOpenModal('move')}>
              <i className="fas fa-sync-alt"></i> Перемещение
            </button>
          </div>
        </div>

        <div className="search-section">
          <input
            type="text"
            placeholder="Поиск по документу"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
          />
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Тип</th>
                <th>Дата</th>
                <th>Документ</th>
                <th>Товар</th>
                <th>Количество</th>
                <th>Ячейка</th>
                <th>Ответственный</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              {filteredOperations.map(op => {
                const good = getGoodById(op.goodId);
                const location = getLocationById(op.locationId);

                let typeBadge = '';
                if (op.type === 'income') {
                  typeBadge = '<span class="badge badge-success">Приход</span>';
                } else if (op.type === 'outcome') {
                  typeBadge = '<span class="badge badge-danger">Расход</span>';
                } else {
                  typeBadge = '<span class="badge badge-warning">Перемещение</span>';
                }

                let statusBadge = op.status === 'completed' ?
                  '<span class="badge badge-success">Выполнено</span>' :
                  '<span class="badge badge-warning">В ожидании</span>';

                return (
                  <tr key={op.id}>
                    <td>{op.id}</td>
                    <td dangerouslySetInnerHTML={{ __html: typeBadge }}></td>
                    <td>{new Date(op.date).toLocaleDateString('ru-RU')}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {op.document}
                        {op.notes && (
                          <button
                            className="description-btn"
                            onClick={() => handleShowNotes(op)}
                            title="Показать примечания"
                          >
                            <i className="fas fa-exclamation-circle"></i>
                          </button>
                        )}
                      </div>
                    </td>
                    <td>{good ? good.name : 'Неизвестно'}</td>
                    <td>{op.quantity}</td>
                    <td>{location ? location.code : '—'}</td>
                    <td>{op.responsible}</td>
                    <td dangerouslySetInnerHTML={{ __html: statusBadge }}></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <OperationModal
          operationType={operationType}
          goods={goods}
          locations={locations}
          onSave={handleSaveOperation}
          onClose={() => setShowModal(false)}
        />
      )}

      {showNotesModal && notesOperation && (
        <div className="modal active">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3>Примечания к операции</h3>
              <button className="close" onClick={() => setShowNotesModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ padding: '20px 0' }}>
                <h4 style={{ margin: '0 0 15px 0', color: 'var(--text-color, #2c3e50)' }}>
                  Операция {notesOperation.document}
                </h4>
                <p style={{ margin: 0, lineHeight: '1.6', color: 'var(--text-color, #6c757d)' }}>
                  {notesOperation.notes || 'Примечания отсутствуют'}
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn" onClick={() => setShowNotesModal(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Operations;
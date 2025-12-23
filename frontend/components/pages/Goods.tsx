import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { Good } from '../../types';
import GoodModal from '../modals/GoodModal';

interface GoodsProps {
  goods: Good[];
  onUpdateGoods: (goods: Good[]) => void;
}

const Goods: React.FC<GoodsProps> = ({ goods, onUpdateGoods }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingGood, setEditingGood] = useState<Good | null>(null);
  const [showDescriptionModal, setShowDescriptionModal] = useState(false);
  const [descriptionGood, setDescriptionGood] = useState<Good | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredGoods = goods.filter(good => good.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAddGood = () => {
    setEditingGood(null);
    setShowModal(true);
  };

  const handleEditGood = (good: Good) => {
    setEditingGood(good);
    setShowModal(true);
  };

  const handleDeleteGood = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
      const updatedGoods = goods.filter(g => g.id !== id);
      onUpdateGoods(updatedGoods);
      toast.success('Товар успешно удален');
    }
  };

  const handleSaveGood = (good: Omit<Good, 'id'>) => {
    let updatedGoods: Good[];
    if (editingGood) {
      updatedGoods = goods.map(g => g.id === editingGood.id ? { ...good, id: editingGood.id } : g);
      toast.success('Товар успешно обновлен');
    } else {
      const newId = goods.length > 0 ? Math.max(...goods.map(g => g.id)) + 1 : 1;
      updatedGoods = [...goods, { ...good, id: newId }];
      toast.success('Товар успешно добавлен');
    }
    onUpdateGoods(updatedGoods);
    setShowModal(false);
  };

  const handleShowDescription = (good: Good) => {
    setDescriptionGood(good);
    setShowDescriptionModal(true);
  };

  return (
    <>
      <div id="goods" className="tab-content active">
        <div className="page-header">
          <h2><i className="fas fa-boxes"></i> Управление товарами</h2>
          <button className="btn btn-primary" onClick={handleAddGood}>
            <i className="fas fa-plus"></i> Добавить товар
          </button>
        </div>

        <div className="search-section">
          <input
            type="text"
            placeholder="Поиск по названию товара"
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
                <th>Название</th>
                <th>Артикул</th>
                <th>Категория</th>
                <th>Ед. изм.</th>
                <th>Запас</th>
                <th>Мин. запас</th>
                <th>Цена</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredGoods.map(good => (
                <tr key={good.id}>
                  <td>{good.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {good.name}
                      <button
                        className="description-btn"
                        onClick={() => handleShowDescription(good)}
                        title="Показать описание"
                      >
                        <i className="fas fa-exclamation-circle"></i>
                      </button>
                    </div>
                  </td>
                  <td>{good.article}</td>
                  <td>{good.category}</td>
                  <td>{good.unit}</td>
                  <td>{good.quantity}</td>
                  <td>{good.minQuantity}</td>
                  <td>{good.price.toLocaleString('ru-RU')} ₽</td>
                  <td>
                    <span className={`badge ${good.quantity <= good.minQuantity ? 'badge-danger' : 'badge-success'}`}>
                      {good.quantity <= good.minQuantity ? 'Низкий запас' : 'В норме'}
                    </span>
                  </td>
                    <td>
                      <div className="actions">
                        <button className="action-btn edit" onClick={() => handleEditGood(good)}>
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="action-btn delete" onClick={() => handleDeleteGood(good.id)}>
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <GoodModal
          good={editingGood}
          onSave={handleSaveGood}
          onClose={() => setShowModal(false)}
        />
      )}

      {showDescriptionModal && descriptionGood && (
        <div className="modal active">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3>Описание товара</h3>
              <button className="close" onClick={() => setShowDescriptionModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ padding: '20px 0' }}>
                <h4 style={{ margin: '0 0 15px 0', color: 'var(--text-color, #2c3e50)' }}>{descriptionGood.name}</h4>
                <p style={{ margin: 0, lineHeight: '1.6', color: 'var(--text-color, #6c757d)' }}>{descriptionGood.description}</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn" onClick={() => setShowDescriptionModal(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Goods;
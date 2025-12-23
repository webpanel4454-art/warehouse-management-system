import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import type { Location } from '../../types';
import LocationModal from '../modals/LocationModal';

interface LocationsProps {
  locations: Location[];
  onUpdateLocations: (locations: Location[]) => void;
}

const Locations: React.FC<LocationsProps> = ({ locations, onUpdateLocations }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoLocation, setInfoLocation] = useState<Location | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (showInfoModal) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [showInfoModal]);

  const filteredLocations = locations.filter(location => location.code.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAddLocation = () => {
    setEditingLocation(null);
    setShowModal(true);
  };

  const handleEditLocation = (id: number) => {
    const location = locations.find(loc => loc.id === id);
    if (location) {
      setEditingLocation(location);
      setShowModal(true);
    }
  };

  const handleDeleteLocation = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить эту ячейку?')) {
      const updatedLocations = locations.filter(loc => loc.id !== id);
      onUpdateLocations(updatedLocations);
      toast.success('Ячейка успешно удалена');
    }
  };

  const handleSaveLocation = (locationData: Omit<Location, 'id'>) => {
    if (editingLocation) {
      
      const updatedLocations = locations.map(loc =>
        loc.id === editingLocation.id
          ? { ...locationData, id: editingLocation.id }
          : loc
      );
      onUpdateLocations(updatedLocations);
      toast.success('Ячейка успешно обновлена');
    } else {
      
      const newId = Math.max(...locations.map(l => l.id), 0) + 1;
      const newLocation: Location = { ...locationData, id: newId };
      onUpdateLocations([...locations, newLocation]);
      toast.success('Ячейка успешно добавлена');
    }
    setShowModal(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingLocation(null);
  };

  const handleShowInfo = (location: Location) => {
    setInfoLocation(location);
    setShowInfoModal(true);
  };

  return (
    <div id="locations" className="tab-content active">
      <div className="page-header">
        <h2><i className="fas fa-map-marker-alt"></i> Складские ячейки</h2>
        <button className="btn btn-primary" onClick={handleAddLocation}>
          <i className="fas fa-plus"></i> Добавить ячейку
        </button>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Поиск по коду ячейки"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
        />
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Код ячейки</th>
              <th>Зона</th>
              <th>Тип</th>
              <th>Вместимость</th>
              <th>Заполнено</th>
              <th>Текущий товар</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {filteredLocations.map(location => {
              const fillPercentage = location.capacity > 0 ?
                Math.round((location.currentQuantity / location.capacity) * 100) : 0;

              let statusBadge = '';
              if (location.status === 'active') {
                statusBadge = '<span class="badge badge-success">Заполнена</span>';
              } else if (location.status === 'partial') {
                statusBadge = '<span class="badge badge-warning">Частично</span>';
              } else {
                statusBadge = '<span class="badge">Пустая</span>';
              }

              return (
                <tr key={location.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {location.code}
                      <button
                        className="info-btn"
                        onClick={() => handleShowInfo(location)}
                        title="Показать информацию"
                      >
                        <i className="fas fa-info-circle"></i>
                      </button>
                    </div>
                  </td>
                  <td>{location.zone}</td>
                  <td>{location.type}</td>
                  <td>{location.capacity}</td>
                  <td>
                    <div>{location.currentQuantity} ({fillPercentage}%)</div>
                    <div style={{ background: '#e0e0e0', height: '5px', borderRadius: '3px', marginTop: '5px' }}>
                      <div
                        style={{
                          background: '#3498db',
                          width: `${fillPercentage}%`,
                          height: '100%',
                          borderRadius: '3px'
                        }}
                      ></div>
                    </div>
                  </td>
                  <td>{location.currentGood || '—'}</td>
                  <td dangerouslySetInnerHTML={{ __html: statusBadge }}></td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleEditLocation(location.id)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn delete" onClick={() => handleDeleteLocation(location.id)}>
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <LocationModal
          location={editingLocation}
          onSave={handleSaveLocation}
          onClose={handleCloseModal}
        />
      )}

      {showInfoModal && infoLocation && createPortal(
        <div className="modal active">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3>Информация о ячейке</h3>
              <button className="close" onClick={() => setShowInfoModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ padding: '20px 0' }}>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Код ячейки:</strong> {infoLocation.code}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Зона:</strong> {infoLocation.zone}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Тип:</strong> {infoLocation.type}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Вместимость:</strong> {infoLocation.capacity}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Текущий товар:</strong> {infoLocation.currentGood || 'Пустая'}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Текущее количество:</strong> {infoLocation.currentQuantity}
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Статус:</strong> {
                    infoLocation.status === 'active' ? 'Заполнена' :
                    infoLocation.status === 'partial' ? 'Частично заполнена' : 'Пустая'
                  }
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <strong>Заполненность:</strong> {
                    infoLocation.capacity > 0 ?
                    Math.round((infoLocation.currentQuantity / infoLocation.capacity) * 100) + '%' :
                    'Н/Д'
                  }
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn" onClick={() => setShowInfoModal(false)}>Закрыть</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Locations;
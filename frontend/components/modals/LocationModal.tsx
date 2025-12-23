import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Location } from '../types';

interface LocationModalProps {
  location: Location | null;
  onSave: (location: Omit<Location, 'id'>) => void;
  onClose: () => void;
}

const LocationModal: React.FC<LocationModalProps> = ({ location, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    code: '',
    zone: 'Зона А',
    type: 'Стеллаж',
    capacity: 100,
    currentGood: '',
    currentQuantity: 0,
    status: 'empty' as 'active' | 'partial' | 'empty'
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (location) {
      setFormData({
        code: location.code,
        zone: location.zone,
        type: location.type,
        capacity: location.capacity,
        currentGood: location.currentGood,
        currentQuantity: location.currentQuantity,
        status: location.status
      });
    } else {
      setFormData({
        code: '',
        zone: 'Зона А',
        type: 'Стеллаж',
        capacity: 100,
        currentGood: '',
        currentQuantity: 0,
        status: 'empty'
      });
    }
  }, [location]);

  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: {[key: string]: string} = {};

    
    if (!formData.code.trim()) {
      newErrors.code = 'Код ячейки обязателен для заполнения';
    }
    if (formData.capacity <= 0) {
      newErrors.capacity = 'Вместимость должна быть больше 0';
    }
    if (formData.currentQuantity < 0) {
      newErrors.currentQuantity = 'Текущее количество не может быть отрицательным';
    }
    if (formData.currentQuantity > formData.capacity) {
      newErrors.currentQuantity = 'Текущее количество не может превышать вместимость';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSave(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'capacity' || name === 'currentQuantity' ? parseInt(value) || 0 : value
    }));

    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return createPortal(
    <div className="modal active">
      <div className="modal-content">
        <div className="modal-header">
          <h3>{location ? 'Редактирование ячейки' : 'Добавление ячейки'}</h3>
          <button className="close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <form id="location-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="code">Код ячейки *</label>
                <input
                  type="text"
                  className={`form-control ${errors.code ? 'error' : ''}`}
                  id="code"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="A-01"
                  required
                />
                {errors.code && <div className="error-message">{errors.code}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="zone">Зона</label>
                <select
                  className="form-control"
                  id="zone"
                  name="zone"
                  value={formData.zone}
                  onChange={handleChange}
                >
                  <option value="Зона А">Зона А</option>
                  <option value="Зона Б">Зона Б</option>
                  <option value="Зона С">Зона С</option>
                  <option value="Зона D">Зона D</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="type">Тип</label>
                <select
                  className="form-control"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="Стеллаж">Стеллаж</option>
                  <option value="Паллета">Паллета</option>
                  <option value="Холодильник">Холодильник</option>
                  <option value="Контейнер">Контейнер</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="capacity">Вместимость</label>
                <input
                  type="number"
                  className={`form-control ${errors.capacity ? 'error' : ''}`}
                  id="capacity"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  min="1"
                  placeholder="100"
                />
                {errors.capacity && <div className="error-message">{errors.capacity}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="currentGood">Текущий товар</label>
                <input
                  type="text"
                  className="form-control"
                  id="currentGood"
                  name="currentGood"
                  value={formData.currentGood}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="currentQuantity">Текущее количество</label>
                <input
                  type="number"
                  className={`form-control ${errors.currentQuantity ? 'error' : ''}`}
                  id="currentQuantity"
                  name="currentQuantity"
                  value={formData.currentQuantity}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                />
                {errors.currentQuantity && <div className="error-message">{errors.currentQuantity}</div>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="status">Статус</label>
              <select
                className="form-control"
                id="status"
                name="status"
                value={formData.status}
        onChange={handleChange}
      >
        <option value="empty">Пустая</option>
        <option value="partial">Частично</option>
        <option value="active">Заполнена</option>
      </select>
    </div>
  </form>
</div>
        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Отмена</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Сохранить</button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LocationModal;
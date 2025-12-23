import React, { useState, useEffect } from 'react';
import type { Good, Location } from '../types';

interface OperationModalProps {
  operationType: 'income' | 'outcome' | 'move';
  goods: Good[];
  locations: Location[];
  onSave: (operation: Omit<import('../types').Operation, 'id' | 'status'>) => void;
  onClose: () => void;
}

const OperationModal: React.FC<OperationModalProps> = ({
  operationType,
  goods,
  locations,
  onSave,
  onClose
}) => {
  const [formData, setFormData] = useState({
    type: operationType,
    date: new Date().toISOString().split('T')[0],
    document: '',
    goodId: 0,
    quantity: 1,
    locationId: 0,
    responsible: 'Иванов И.И.',
    notes: ''
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    setFormData(prev => ({ ...prev, type: operationType }));

    
    const docPrefix = operationType === 'income' ? 'НК' : operationType === 'outcome' ? 'РН' : 'ПР';
    const randomNum = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    setFormData(prev => ({ ...prev, document: `${docPrefix}-${randomNum}` }));
  }, [operationType]);

  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: {[key: string]: string} = {};

    
    if (!formData.document.trim()) {
      newErrors.document = 'Номер документа обязателен для заполнения';
    }
    if (!formData.goodId || formData.goodId === 0) {
      newErrors.goodId = 'Необходимо выбрать товар';
    }
    if (formData.quantity <= 0) {
      newErrors.quantity = 'Количество должно быть больше 0';
    }
    if (!formData.locationId || formData.locationId === 0) {
      newErrors.locationId = 'Необходимо выбрать ячейку';
    }
    if (!formData.responsible.trim()) {
      newErrors.responsible = 'Ответственный обязателен для заполнения';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSave(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'goodId' || name === 'locationId' || name === 'quantity' ? parseInt(value) || 0 : value
    }));

    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const getTitle = () => {
    switch (operationType) {
      case 'income': return 'Приход товара';
      case 'outcome': return 'Расход товара';
      case 'move': return 'Перемещение товара';
      default: return 'Операция';
    }
  };

  return (
    <div className="modal active">
      <div className="modal-content">
        <div className="modal-header">
          <h3>{getTitle()}</h3>
          <button className="close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="type">Тип операции</label>
                <select
                  className="form-control"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="income">Приход</option>
                  <option value="outcome">Расход</option>
                  <option value="move">Перемещение</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">Дата операции</label>
                <input
                  type="date"
                  className="form-control"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="document">Номер документа</label>
                <input
                  type="text"
                  className={`form-control ${errors.document ? 'error' : ''}`}
                  id="document"
                  name="document"
                  value={formData.document}
                  onChange={handleChange}
                  placeholder="НК-001234"
                  required
                />
                {errors.document && <div className="error-message">{errors.document}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="goodId">Товар</label>
                <select
                  className={`form-control ${errors.goodId ? 'error' : ''}`}
                  id="goodId"
                  name="goodId"
                  value={formData.goodId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Выберите товар</option>
                  {goods.map(good => (
                    <option key={good.id} value={good.id}>
                      {good.name} ({good.article}) - {good.quantity} {good.unit}
                    </option>
                  ))}
                </select>
                {errors.goodId && <div className="error-message">{errors.goodId}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="quantity">Количество</label>
                <input
                  type="number"
                  className={`form-control ${errors.quantity ? 'error' : ''}`}
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="1"
                />
                {errors.quantity && <div className="error-message">{errors.quantity}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="locationId">Ячейка</label>
                <select
                  className={`form-control ${errors.locationId ? 'error' : ''}`}
                  id="locationId"
                  name="locationId"
                  value={formData.locationId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Выберите ячейку</option>
                  {locations.map(location => (
                    <option key={location.id} value={location.id}>
                      {location.code} ({location.zone}) - {location.currentQuantity}/{location.capacity}
                    </option>
                  ))}
                </select>
                {errors.locationId && <div className="error-message">{errors.locationId}</div>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="responsible">Ответственный</label>
              <input
                type="text"
                className={`form-control ${errors.responsible ? 'error' : ''}`}
                id="responsible"
                name="responsible"
                value={formData.responsible}
                onChange={handleChange}
                placeholder="Иванов И.И."
                required
              />
              {errors.responsible && <div className="error-message">{errors.responsible}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="notes">Примечания</label>
              <textarea
                className="form-control"
                id="notes"
                name="notes"
                rows={2}
                value={formData.notes}
                onChange={handleChange}
              ></textarea>
            </div>
          </form>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Отмена</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Сохранить операцию</button>
        </div>
      </div>
    </div>
  );
};

export default OperationModal;
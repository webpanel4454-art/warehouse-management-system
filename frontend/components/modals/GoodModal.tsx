import React, { useState, useEffect } from 'react';
import type { Good } from '../types';

interface GoodModalProps {
  good: Good | null;
  onSave: (good: Omit<Good, 'id'>) => void;
  onClose: () => void;
}

const GoodModal: React.FC<GoodModalProps> = ({ good, onSave, onClose }) => {
  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    article: '',
    category: 'Электроника',
    unit: 'шт.',
    quantity: 0,
    minQuantity: 5,
    price: 0,
    supplier: '',
    description: ''
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (good) {
      setFormData({
        name: good.name,
        article: good.article,
        category: good.category,
        unit: good.unit,
        quantity: good.quantity,
        minQuantity: good.minQuantity,
        price: good.price,
        supplier: good.supplier,
        description: good.description
      });
    } else {
      setFormData({
        name: '',
        article: '',
        category: 'Электроника',
        unit: 'шт.',
        quantity: 0,
        minQuantity: 5,
        price: 0,
        supplier: '',
        description: ''
      });
    }
  }, [good]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: {[key: string]: string} = {};

    
    if (!formData.name.trim()) {
      newErrors.name = 'Название товара обязательно для заполнения';
    }
    if (!formData.article.trim()) {
      newErrors.article = 'Артикул товара обязателен для заполнения';
    }
    if (formData.quantity < 0) {
      newErrors.quantity = 'Количество не может быть отрицательным';
    }
    if (formData.minQuantity < 0) {
      newErrors.minQuantity = 'Минимальный запас не может быть отрицательным';
    }
    if (formData.price < 0) {
      newErrors.price = 'Цена не может быть отрицательной';
    }
    if (!formData.supplier.trim()) {
      newErrors.supplier = 'Поставщик обязателен для заполнения';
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
      [name]: name === 'quantity' || name === 'minQuantity' || name === 'price' ? parseFloat(value) || 0 : value
    }));

    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="modal active">
      <div className="modal-content">
        <div className="modal-header">
          <h3>{good ? 'Редактирование товара' : 'Добавление товара'}</h3>
          <button className="close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <form id="good-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Название товара *</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ноутбук HP ProBook"
                  required
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="article">Артикул *</label>
                <input
                  type="text"
                  className={`form-control ${errors.article ? 'error' : ''}`}
                  id="article"
                  name="article"
                  value={formData.article}
                  onChange={handleChange}
                  placeholder="NB001"
                  required
                />
                {errors.article && <div className="error-message">{errors.article}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Категория</label>
                <select
                  className="form-control"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Электроника">Электроника</option>
                  <option value="Офис">Офис</option>
                  <option value="Хозтовары">Хозтовары</option>
                  <option value="Мебель">Мебель</option>
                  <option value="Прочее">Прочее</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="unit">Единица измерения</label>
                <select
                  className="form-control"
                  id="unit"
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                >
                  <option value="шт.">шт.</option>
                  <option value="кг">кг</option>
                  <option value="м">м</option>
                  <option value="упак.">упак.</option>
                  <option value="л">л</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="quantity">Начальное количество</label>
                <input
                  type="number"
                  className={`form-control ${errors.quantity ? 'error' : ''}`}
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                />
                {errors.quantity && <div className="error-message">{errors.quantity}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="minQuantity">Минимальный запас</label>
                <input
                  type="number"
                  className={`form-control ${errors.minQuantity ? 'error' : ''}`}
                  id="minQuantity"
                  name="minQuantity"
                  value={formData.minQuantity}
                  onChange={handleChange}
                  min="0"
                  placeholder="5"
                />
                {errors.minQuantity && <div className="error-message">{errors.minQuantity}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Цена (руб.)</label>
                <input
                  type="number"
                  className={`form-control ${errors.price ? 'error' : ''}`}
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
                {errors.price && <div className="error-message">{errors.price}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="supplier">Поставщик</label>
                <input
                  type="text"
                  className={`form-control ${errors.supplier ? 'error' : ''}`}
                  id="supplier"
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleChange}
                  placeholder="ООО ТехноПоставка"
                />
                {errors.supplier && <div className="error-message">{errors.supplier}</div>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Описание</label>
              <textarea
                className="form-control"
                id="description"
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Подробное описание товара"
              ></textarea>
            </div>
          </form>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Отмена</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Сохранить</button>
        </div>
      </div>
    </div>
  );
};

export default GoodModal;
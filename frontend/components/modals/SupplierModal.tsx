import React, { useState, useEffect } from 'react';
import type { Supplier } from '../types';

interface SupplierModalProps {
  supplier: Supplier | null;
  onSave: (supplier: Omit<Supplier, 'id'>) => void;
  onClose: () => void;
}

const SupplierModal: React.FC<SupplierModalProps> = ({ supplier, onSave, onClose }) => {
  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    address: '',
    contactPerson: '',
    status: 'active' as 'active' | 'inactive'
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (supplier) {
      setFormData({
        name: supplier.name,
        company: supplier.company,
        phone: supplier.phone,
        email: supplier.email,
        address: supplier.address,
        contactPerson: supplier.contactPerson,
        status: supplier.status
      });
    } else {
      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        address: '',
        contactPerson: '',
        status: 'active'
      });
    }
  }, [supplier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: {[key: string]: string} = {};

    
    if (!formData.name.trim()) {
      newErrors.name = 'Имя поставщика обязательно для заполнения';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Компания обязательна для заполнения';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен для заполнения';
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
      [name]: value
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
          <h3>{supplier ? 'Редактирование поставщика' : 'Добавление поставщика'}</h3>
          <button className="close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <form id="supplier-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Имя поставщика *</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Введите имя контактного лица"
                  required
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="company">Компания *</label>
                <input
                  type="text"
                  className={`form-control ${errors.company ? 'error' : ''}`}
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="ООО Компания или ИП Иванов"
                  required
                />
                {errors.company && <div className="error-message">{errors.company}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input
                  type="tel"
                  className="form-control"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+7 (XXX) XXX-XX-XX"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contact@supplier.com"
                  required
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contactPerson">Контактное лицо</label>
                <input
                  type="text"
                  className="form-control"
                  id="contactPerson"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="ФИО контактного лица"
                />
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
                  <option value="active">Активен</option>
                  <option value="inactive">Неактивен</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Адрес</label>
              <textarea
                className="form-control"
                id="address"
                name="address"
                rows={2}
                value={formData.address}
                onChange={handleChange}
                placeholder="г. Москва, ул. Ленина, д. 10"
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

export default SupplierModal;
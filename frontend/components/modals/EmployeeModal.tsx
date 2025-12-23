import React, { useState, useEffect } from 'react';
import type { Employee } from '../types';

interface EmployeeModalProps {
  employee: Employee | null;
  onSave: (employee: Omit<Employee, 'id'>) => void;
  onClose: () => void;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({ employee, onSave, onClose }) => {
  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: 'Логистика',
    phone: '',
    email: '',
    hireDate: '',
    status: 'active' as 'active' | 'inactive'
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        position: employee.position,
        department: employee.department,
        phone: employee.phone,
        email: employee.email,
        hireDate: employee.hireDate,
        status: employee.status
      });
    } else {
      setFormData({
        name: '',
        position: '',
        department: 'Логистика',
        phone: '',
        email: '',
        hireDate: new Date().toISOString().split('T')[0],
        status: 'active'
      });
    }
  }, [employee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: {[key: string]: string} = {};

    
    if (!formData.name.trim()) {
      newErrors.name = 'ФИО обязательно для заполнения';
    }
    if (!formData.position.trim()) {
      newErrors.position = 'Должность обязательна для заполнения';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен для заполнения';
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
          <h3>{employee ? 'Редактирование сотрудника' : 'Добавление сотрудника'}</h3>
          <button className="close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <form id="employee-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">ФИО *</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Введите ФИО сотрудника"
                  required
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="position">Должность *</label>
                <input
                  type="text"
                  className={`form-control ${errors.position ? 'error' : ''}`}
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="Введите должность"
                  required
                />
                {errors.position && <div className="error-message">{errors.position}</div>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="department">Отдел</label>
                <select
                  className="form-control"
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="Логистика">Логистика</option>
                  <option value="Финансы">Финансы</option>
                  <option value="Продажи">Продажи</option>
                  <option value="Администрация">Администрация</option>
                  <option value="Прочее">Прочее</option>
                </select>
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
                  placeholder="example@email.com"
                  required
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="hireDate">Дата приема на работу</label>
              <input
                type="date"
                className="form-control"
                id="hireDate"
                name="hireDate"
                value={formData.hireDate}
                onChange={handleChange}
              />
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

export default EmployeeModal;
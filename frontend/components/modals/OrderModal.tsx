import React, { useState, useEffect } from 'react';
import type { Order, OrderItem, Employee, Client, Supplier, Good } from '../types';

interface OrderModalProps {
  order: Order | null;
  employees: Employee[];
  clients: Client[];
  suppliers: Supplier[];
  goods: Good[];
  onSave: (order: Omit<Order, 'id'>) => void;
  onClose: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({
  order,
  employees,
  clients,
  suppliers,
  goods,
  onSave,
  onClose
}) => {
  useEffect(() => {
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, []);

  const [formData, setFormData] = useState({
    type: 'purchase' as 'purchase' | 'sale',
    clientId: undefined as number | undefined,
    supplierId: undefined as number | undefined,
    employeeId: 0,
    date: '',
    status: 'pending' as 'pending' | 'processing' | 'completed' | 'cancelled',
    totalAmount: 0,
    items: [] as OrderItem[],
    notes: ''
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (order) {
      setFormData({
        type: order.type,
        clientId: order.clientId,
        supplierId: order.supplierId,
        employeeId: order.employeeId,
        date: order.date,
        status: order.status,
        totalAmount: order.totalAmount,
        items: order.items,
        notes: order.notes || ''
      });
    } else {
      setFormData({
        type: 'purchase',
        clientId: undefined,
        supplierId: undefined,
        employeeId: employees.length > 0 ? employees[0].id : 0,
        date: new Date().toISOString().split('T')[0],
        status: 'pending',
        totalAmount: 0,
        items: [],
        notes: ''
      });
    }
  }, [order, employees]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: {[key: string]: string} = {};

    
    if (formData.items.length === 0) {
      newErrors.items = 'Добавьте хотя бы один товар в заказ';
    }
    if (!formData.employeeId) {
      newErrors.employeeId = 'Выберите сотрудника';
    }
    if (formData.type === 'sale' && !formData.clientId) {
      newErrors.clientId = 'Выберите клиента для продажи';
    }
    if (formData.type === 'purchase' && !formData.supplierId) {
      newErrors.supplierId = 'Выберите поставщика для закупки';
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
      [name]: name === 'employeeId' || name === 'clientId' || name === 'supplierId'
        ? (value ? parseInt(value) : undefined)
        : value
    }));

    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const addItem = () => {
    const newItem: OrderItem = {
      id: Date.now(),
      goodId: goods.length > 0 ? goods[0].id : 0,
      quantity: 1,
      price: 0,
      total: 0
    };
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const updateItem = (id: number, field: keyof OrderItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          if (field === 'quantity' || field === 'price') {
            updatedItem.total = updatedItem.quantity * updatedItem.price;
          }
          return updatedItem;
        }
        return item;
      })
    }));
  };

  const removeItem = (id: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => sum + item.total, 0);
  };

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      totalAmount: calculateTotal()
    }));
  }, [formData.items]);

  return (
    <div className="modal active">
      <div className="modal-content large-modal">
        <div className="modal-header">
          <h3>{order ? 'Редактирование заказа' : 'Добавление заказа'}</h3>
          <button className="close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <form id="order-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="type">Тип заказа</label>
                <select
                  className="form-control"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="purchase">Закупка</option>
                  <option value="sale">Продажа</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="employeeId">Сотрудник *</label>
                <select
                  className={`form-control ${errors.employeeId ? 'error' : ''}`}
                  id="employeeId"
                  name="employeeId"
                  value={formData.employeeId || ''}
                  onChange={handleChange}
                  required
                >
                  <option value="">Выберите сотрудника</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
                {errors.employeeId && <div className="error-message">{errors.employeeId}</div>}
              </div>
            </div>

            <div className="form-row">
              {formData.type === 'sale' && (
                <div className="form-group">
                  <label htmlFor="clientId">Клиент *</label>
                  <select
                    className={`form-control ${errors.clientId ? 'error' : ''}`}
                    id="clientId"
                    name="clientId"
                    value={formData.clientId || ''}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Выберите клиента</option>
                    {clients.map(client => (
                      <option key={client.id} value={client.id}>{client.company}</option>
                    ))}
                  </select>
                  {errors.clientId && <div className="error-message">{errors.clientId}</div>}
                </div>
              )}
              {formData.type === 'purchase' && (
                <div className="form-group">
                  <label htmlFor="supplierId">Поставщик *</label>
                  <select
                    className={`form-control ${errors.supplierId ? 'error' : ''}`}
                    id="supplierId"
                    name="supplierId"
                    value={formData.supplierId || ''}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Выберите поставщика</option>
                    {suppliers.map(supplier => (
                      <option key={supplier.id} value={supplier.id}>{supplier.company}</option>
                    ))}
                  </select>
                  {errors.supplierId && <div className="error-message">{errors.supplierId}</div>}
                </div>
              )}
              <div className="form-group">
                <label htmlFor="status">Статус</label>
                <select
                  className="form-control"
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="pending">Ожидает</option>
                  <option value="processing">В обработке</option>
                  <option value="completed">Завершен</option>
                  <option value="cancelled">Отменен</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Дата</label>
                <input
                  type="date"
                  className="form-control"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Общая сумма</label>
                <input
                  type="text"
                  className="form-control"
                  value={`${calculateTotal().toLocaleString('ru-RU')} ₽`}
                  readOnly
                />
              </div>
            </div>

            <div className="form-group">
              <label>Товары в заказе</label>
              <button type="button" className="btn btn-sm btn-primary" onClick={addItem}>
                <i className="fas fa-plus"></i> Добавить товар
              </button>
              {errors.items && <div className="error-message" style={{ marginTop: '5px' }}>{errors.items}</div>}
            </div>

            <div className="table-responsive" style={{ marginTop: '10px' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Товар</th>
                    <th>Количество</th>
                    <th>Цена</th>
                    <th>Сумма</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.map(item => {
                    const good = goods.find(g => g.id === item.goodId);
                    return (
                      <tr key={item.id}>
                        <td>
                          <select
                            className="form-control"
                            value={item.goodId}
                            onChange={(e) => updateItem(item.id, 'goodId', parseInt(e.target.value))}
                          >
                            {goods.map(g => (
                              <option key={g.id} value={g.id}>{g.name}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            type="number"
                            className="form-control"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                            min="0"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            className="form-control"
                            value={item.price}
                            onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                            min="0"
                            step="0.01"
                          />
                        </td>
                        <td>{item.total.toLocaleString('ru-RU')} ₽</td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => removeItem(item.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Примечания</label>
              <textarea
                className="form-control"
                id="notes"
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Дополнительная информация о заказе"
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

export default OrderModal;
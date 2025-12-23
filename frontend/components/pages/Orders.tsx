import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { Order, Employee, Client, Supplier, Good } from '../../types';
import OrderModal from '../modals/OrderModal';

interface OrdersProps {
  orders: Order[];
  employees: Employee[];
  clients: Client[];
  suppliers: Supplier[];
  goods: Good[];
  onUpdateOrders: (orders: Order[]) => void;
}

const Orders: React.FC<OrdersProps> = ({
  orders,
  employees,
  clients,
  suppliers,
  goods,
  onUpdateOrders
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsOrder, setDetailsOrder] = useState<Order | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toString().includes(searchTerm) ||
      (order.type === 'sale' && clients.find(c => c.id === order.clientId)?.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.type === 'purchase' && suppliers.find(s => s.id === order.supplierId)?.company.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddOrder = () => {
    setEditingOrder(null);
    setShowModal(true);
  };

  const handleEditOrder = (order: Order) => {
    setEditingOrder(order);
    setShowModal(true);
  };

  const handleDeleteOrder = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот заказ?')) {
      const updatedOrders = orders.filter(o => o.id !== id);
      onUpdateOrders(updatedOrders);
      toast.success('Заказ успешно удален');
    }
  };

  const handleSaveOrder = (order: Omit<Order, 'id'>) => {
    let updatedOrders: Order[];
    if (editingOrder) {
      updatedOrders = orders.map(o => o.id === editingOrder.id ? { ...order, id: editingOrder.id } : o);
      toast.success('Заказ успешно обновлен');
    } else {
      const newId = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
      updatedOrders = [...orders, { ...order, id: newId }];
      toast.success('Заказ успешно добавлен');
    }
    onUpdateOrders(updatedOrders);
    setShowModal(false);
  };

  const handleShowDetails = (order: Order) => {
    setDetailsOrder(order);
    setShowDetailsModal(true);
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'badge-warning',
      processing: 'badge-info',
      completed: 'badge-success',
      cancelled: 'badge-danger'
    };
    const labels = {
      pending: 'Ожидает',
      processing: 'В обработке',
      completed: 'Завершен',
      cancelled: 'Отменен'
    };
    return <span className={`badge ${badges[status as keyof typeof badges]}`}>{labels[status as keyof typeof labels]}</span>;
  };

  const getOrderTitle = (order: Order) => {
    if (order.type === 'sale') {
      const client = clients.find(c => c.id === order.clientId);
      return `Продажа ${client?.company || 'Неизвестный клиент'}`;
    } else {
      const supplier = suppliers.find(s => s.id === order.supplierId);
      return `Закупка ${supplier?.company || 'Неизвестный поставщик'}`;
    }
  };

  return (
    <>
      <div id="orders" className="tab-content active">
        <div className="page-header">
          <h2><i className="fas fa-shopping-cart"></i> Управление заказами</h2>
          <button className="btn btn-primary" onClick={handleAddOrder}>
            <i className="fas fa-plus"></i> Добавить заказ
          </button>
        </div>

        <div className="form-container">
          <div className="form-row">
            <div className="form-group">
              <input
                type="text"
                placeholder="Поиск по ID или контрагенту"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <select
                className="form-control"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">Все статусы</option>
                <option value="pending">Ожидает</option>
                <option value="processing">В обработке</option>
                <option value="completed">Завершен</option>
                <option value="cancelled">Отменен</option>
              </select>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Тип</th>
                <th>Контрагент</th>
                <th>Сотрудник</th>
                <th>Дата</th>
                <th>Сумма</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => {
                const employee = employees.find(e => e.id === order.employeeId);
                return (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.type === 'sale' ? 'Продажа' : 'Закупка'}</td>
                    <td>
                      {order.type === 'sale'
                        ? clients.find(c => c.id === order.clientId)?.company || 'Неизвестный клиент'
                        : suppliers.find(s => s.id === order.supplierId)?.company || 'Неизвестный поставщик'
                      }
                    </td>
                    <td>{employee?.name || 'Неизвестный сотрудник'}</td>
                    <td>{new Date(order.date).toLocaleDateString('ru-RU')}</td>
                    <td>{order.totalAmount.toLocaleString('ru-RU')} ₽</td>
                    <td>{getStatusBadge(order.status)}</td>
                    <td>
                      <div className="actions">
                        <button className="action-btn edit" onClick={() => handleEditOrder(order)}>
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="action-btn view" onClick={() => handleShowDetails(order)}>
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="action-btn delete" onClick={() => handleDeleteOrder(order.id)}>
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
      </div>

      {showModal && (
        <OrderModal
          order={editingOrder}
          employees={employees}
          clients={clients}
          suppliers={suppliers}
          goods={goods}
          onSave={handleSaveOrder}
          onClose={() => setShowModal(false)}
        />
      )}

      {showDetailsModal && detailsOrder && (
        <div className="modal active">
          <div className="modal-content large-modal">
            <div className="modal-header">
              <h3>Детали заказа #{detailsOrder.id}</h3>
              <button className="close" onClick={() => setShowDetailsModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ marginBottom: '20px' }}>
                <h4>{getOrderTitle(detailsOrder)}</h4>
                <p><strong>Дата:</strong> {new Date(detailsOrder.date).toLocaleDateString('ru-RU')}</p>
                <p><strong>Статус:</strong> {getStatusBadge(detailsOrder.status)}</p>
                <p><strong>Общая сумма:</strong> {detailsOrder.totalAmount.toLocaleString('ru-RU')} ₽</p>
                {detailsOrder.notes && <p><strong>Примечания:</strong> {detailsOrder.notes}</p>}
              </div>

              <h4>Товары в заказе</h4>
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Товар</th>
                      <th>Количество</th>
                      <th>Цена</th>
                      <th>Сумма</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailsOrder.items.map(item => {
                      const good = goods.find(g => g.id === item.goodId);
                      return (
                        <tr key={item.id}>
                          <td>{good?.name || 'Неизвестный товар'}</td>
                          <td>{item.quantity} {good?.unit || ''}</td>
                          <td>{item.price.toLocaleString('ru-RU')} ₽</td>
                          <td>{item.total.toLocaleString('ru-RU')} ₽</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn" onClick={() => setShowDetailsModal(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Orders;
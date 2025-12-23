import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { Supplier } from '../../types';
import SupplierModal from '../modals/SupplierModal';

interface SuppliersProps {
  suppliers: Supplier[];
  onUpdateSuppliers: (suppliers: Supplier[]) => void;
}

const Suppliers: React.FC<SuppliersProps> = ({ suppliers, onUpdateSuppliers }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddSupplier = () => {
    setEditingSupplier(null);
    setShowModal(true);
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setShowModal(true);
  };

  const handleDeleteSupplier = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этого поставщика?')) {
      const updatedSuppliers = suppliers.filter(s => s.id !== id);
      onUpdateSuppliers(updatedSuppliers);
      toast.success('Поставщик успешно удален');
    }
  };

  const handleSaveSupplier = (supplier: Omit<Supplier, 'id'>) => {
    let updatedSuppliers: Supplier[];
    if (editingSupplier) {
      updatedSuppliers = suppliers.map(s => s.id === editingSupplier.id ? { ...supplier, id: editingSupplier.id } : s);
      toast.success('Поставщик успешно обновлен');
    } else {
      const newId = suppliers.length > 0 ? Math.max(...suppliers.map(s => s.id)) + 1 : 1;
      updatedSuppliers = [...suppliers, { ...supplier, id: newId }];
      toast.success('Поставщик успешно добавлен');
    }
    onUpdateSuppliers(updatedSuppliers);
    setShowModal(false);
  };

  return (
    <>
      <div id="suppliers" className="tab-content active">
        <div className="page-header">
          <h2><i className="fas fa-truck"></i> Управление поставщиками</h2>
          <button className="btn btn-primary" onClick={handleAddSupplier}>
            <i className="fas fa-plus"></i> Добавить поставщика
          </button>
        </div>

        <div className="search-section">
          <input
            type="text"
            placeholder="Поиск по имени или компании"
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
                <th>Имя</th>
                <th>Компания</th>
                <th>Телефон</th>
                <th>Email</th>
                <th>Контактное лицо</th>
                <th>Адрес</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuppliers.map(supplier => (
                <tr key={supplier.id}>
                  <td>{supplier.id}</td>
                  <td>{supplier.name}</td>
                  <td>{supplier.company}</td>
                  <td>{supplier.phone}</td>
                  <td>{supplier.email}</td>
                  <td>{supplier.contactPerson}</td>
                  <td>{supplier.address}</td>
                  <td>
                    <span className={`badge ${supplier.status === 'active' ? 'badge-success' : 'badge-secondary'}`}>
                      {supplier.status === 'active' ? 'Активен' : 'Неактивен'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleEditSupplier(supplier)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn delete" onClick={() => handleDeleteSupplier(supplier.id)}>
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <SupplierModal
          supplier={editingSupplier}
          onSave={handleSaveSupplier}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default Suppliers;
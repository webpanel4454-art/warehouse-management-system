import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { Client } from '../../types';
import ClientModal from '../modals/ClientModal';

interface ClientsProps {
  clients: Client[];
  onUpdateClients: (clients: Client[]) => void;
}

const Clients: React.FC<ClientsProps> = ({ clients, onUpdateClients }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddClient = () => {
    setEditingClient(null);
    setShowModal(true);
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setShowModal(true);
  };

  const handleDeleteClient = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этого клиента?')) {
      const updatedClients = clients.filter(c => c.id !== id);
      onUpdateClients(updatedClients);
      toast.success('Клиент успешно удален');
    }
  };

  const handleSaveClient = (client: Omit<Client, 'id'>) => {
    let updatedClients: Client[];
    if (editingClient) {
      updatedClients = clients.map(c => c.id === editingClient.id ? { ...client, id: editingClient.id } : c);
      toast.success('Клиент успешно обновлен');
    } else {
      const newId = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
      updatedClients = [...clients, { ...client, id: newId }];
      toast.success('Клиент успешно добавлен');
    }
    onUpdateClients(updatedClients);
    setShowModal(false);
  };

  return (
    <>
      <div id="clients" className="tab-content active">
        <div className="page-header">
          <h2><i className="fas fa-user-friends"></i> Управление клиентами</h2>
          <button className="btn btn-primary" onClick={handleAddClient}>
            <i className="fas fa-plus"></i> Добавить клиента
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
              {filteredClients.map(client => (
                <tr key={client.id}>
                  <td>{client.id}</td>
                  <td>{client.name}</td>
                  <td>{client.company}</td>
                  <td>{client.phone}</td>
                  <td>{client.email}</td>
                  <td>{client.contactPerson}</td>
                  <td>{client.address}</td>
                  <td>
                    <span className={`badge ${client.status === 'active' ? 'badge-success' : 'badge-secondary'}`}>
                      {client.status === 'active' ? 'Активен' : 'Неактивен'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleEditClient(client)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn delete" onClick={() => handleDeleteClient(client.id)}>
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
        <ClientModal
          client={editingClient}
          onSave={handleSaveClient}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default Clients;
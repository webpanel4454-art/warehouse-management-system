import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { Employee } from '../../types';
import EmployeeModal from '../modals/EmployeeModal';

interface EmployeesProps {
  employees: Employee[];
  onUpdateEmployees: (employees: Employee[]) => void;
}

const Employees: React.FC<EmployeesProps> = ({ employees, onUpdateEmployees }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
  };

  const handleDeleteEmployee = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этого сотрудника?')) {
      const updatedEmployees = employees.filter(e => e.id !== id);
      onUpdateEmployees(updatedEmployees);
      toast.success('Сотрудник успешно удален');
    }
  };

  const handleSaveEmployee = (employee: Omit<Employee, 'id'>) => {
    let updatedEmployees: Employee[];
    if (editingEmployee) {
      updatedEmployees = employees.map(e => e.id === editingEmployee.id ? { ...employee, id: editingEmployee.id } : e);
      toast.success('Сотрудник успешно обновлен');
    } else {
      const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
      updatedEmployees = [...employees, { ...employee, id: newId }];
      toast.success('Сотрудник успешно добавлен');
    }
    onUpdateEmployees(updatedEmployees);
    setShowModal(false);
  };

  return (
    <>
      <div id="employees" className="tab-content active">
        <div className="page-header">
          <h2><i className="fas fa-users"></i> Управление сотрудниками</h2>
          <button className="btn btn-primary" onClick={handleAddEmployee}>
            <i className="fas fa-plus"></i> Добавить сотрудника
          </button>
        </div>

        <div className="search-section">
          <input
            type="text"
            placeholder="Поиск по имени или должности"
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
                <th>ФИО</th>
                <th>Должность</th>
                <th>Отдел</th>
                <th>Телефон</th>
                <th>Email</th>
                <th>Дата приема</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.position}</td>
                  <td>{employee.department}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.email}</td>
                  <td>{new Date(employee.hireDate).toLocaleDateString('ru-RU')}</td>
                  <td>
                    <span className={`badge ${employee.status === 'active' ? 'badge-success' : 'badge-secondary'}`}>
                      {employee.status === 'active' ? 'Активен' : 'Неактивен'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleEditEmployee(employee)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="action-btn delete" onClick={() => handleDeleteEmployee(employee.id)}>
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
        <EmployeeModal
          employee={editingEmployee}
          onSave={handleSaveEmployee}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default Employees;
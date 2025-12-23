import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/common/Header';
import Navigation from './components/common/Navigation';
import Dashboard from './components/pages/Dashboard';
import Employees from './components/pages/Employees';
import Clients from './components/pages/Clients';
import Suppliers from './components/pages/Suppliers';
import Goods from './components/pages/Goods';
import Orders from './components/pages/Orders';
import Locations from './components/pages/Locations';
import Operations from './components/pages/Operations';
import Reports from './components/pages/Reports';
import type { Good, Location, Operation, Employee, Client, Supplier, Order, Stats } from './types';
import { initializeData, saveToLocalStorage } from './data';
import { useTheme } from './components/ui/ThemeContext';
import './warehouse.css';

function App() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [goods, setGoods] = useState<Good[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [operations, setOperations] = useState<Operation[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [employeesRes, clientsRes, suppliersRes, goodsRes, ordersRes, locationsRes, operationsRes] = await Promise.all([
          fetch('http://localhost:5000/api/employees'),
          fetch('http://localhost:5000/api/clients'),
          fetch('http://localhost:5000/api/suppliers'),
          fetch('http://localhost:5000/api/goods'),
          fetch('http://localhost:5000/api/orders'),
          fetch('http://localhost:5000/api/locations'),
          fetch('http://localhost:5000/api/operations')
        ]);

        const employees = await employeesRes.json();
        const clients = await clientsRes.json();
        const suppliers = await suppliersRes.json();
        const goods = await goodsRes.json();
        const orders = await ordersRes.json();
        const locations = await locationsRes.json();
        const operations = await operationsRes.json();

        setEmployees(employees);
        setClients(clients);
        setSuppliers(suppliers);
        setGoods(goods);
        setOrders(orders);
        setLocations(locations);
        setOperations(operations);

        
        localStorage.removeItem('warehouse-employees');
        localStorage.removeItem('warehouse-clients');
        localStorage.removeItem('warehouse-suppliers');
        localStorage.removeItem('warehouse-goods');
        localStorage.removeItem('warehouse-orders');
        localStorage.removeItem('warehouse-locations');
        localStorage.removeItem('warehouse-operations');
      } catch (error) {
        console.error('Error loading data:', error);
        
        const data = initializeData();
        setEmployees(data.employees);
        setClients(data.clients);
        setSuppliers(data.suppliers);
        setGoods(data.goods);
        setOrders(data.orders);
        setLocations(data.locations);
        setOperations(data.operations);
      }
    };

    loadData();
  }, []);

  const calculateStats = (): Stats => {
    const totalGoods = goods.length;
    const totalLocations = locations.length;
    const totalEmployees = employees.length;
    const totalClients = clients.length;
    const totalSuppliers = suppliers.length;
    const totalOrders = orders.length;

    let lowStockCount = 0;
    let totalValue = 0;

    goods.forEach(good => {
      totalValue += good.quantity * good.price;
      if (good.quantity <= good.minQuantity) {
        lowStockCount++;
      }
    });

    return {
      totalGoods,
      totalLocations,
      lowStockCount,
      totalValue,
      operationsCount: operations.length,
      totalEmployees,
      totalClients,
      totalSuppliers,
      totalOrders
    };
  };

  const handleUpdateEmployees = async (updatedEmployees: Employee[]) => {
    try {
      
      setEmployees(updatedEmployees);
      
    } catch (error) {
      console.error('Error updating employees:', error);
    }
  };

  const handleUpdateClients = (updatedClients: Client[]) => {
    setClients(updatedClients);
    saveToLocalStorage('warehouse-clients', updatedClients);
  };

  const handleUpdateSuppliers = (updatedSuppliers: Supplier[]) => {
    setSuppliers(updatedSuppliers);
    saveToLocalStorage('warehouse-suppliers', updatedSuppliers);
  };

  const handleUpdateGoods = (updatedGoods: Good[]) => {
    setGoods(updatedGoods);
    saveToLocalStorage('warehouse-goods', updatedGoods);
  };

  const handleUpdateOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    saveToLocalStorage('warehouse-orders', updatedOrders);
  };

  const handleUpdateLocations = (updatedLocations: Location[]) => {
    setLocations(updatedLocations);
    saveToLocalStorage('warehouse-locations', updatedLocations);
  };

  const handleUpdateOperations = (updatedOperations: Operation[]) => {
    setOperations(updatedOperations);
    saveToLocalStorage('warehouse-operations', updatedOperations);
  };

  const stats = calculateStats();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} goods={goods} operations={operations} />;
      case 'employees':
        return <Employees employees={employees} onUpdateEmployees={handleUpdateEmployees} />;
      case 'clients':
        return <Clients clients={clients} onUpdateClients={handleUpdateClients} />;
      case 'suppliers':
        return <Suppliers suppliers={suppliers} onUpdateSuppliers={handleUpdateSuppliers} />;
      case 'goods':
        return <Goods goods={goods} onUpdateGoods={handleUpdateGoods} />;
      case 'orders':
        return (
          <Orders
            orders={orders}
            employees={employees}
            clients={clients}
            suppliers={suppliers}
            goods={goods}
            onUpdateOrders={handleUpdateOrders}
          />
        );
      case 'locations':
        return <Locations locations={locations} onUpdateLocations={handleUpdateLocations} />;
      case 'operations':
        return (
          <Operations
            operations={operations}
            goods={goods}
            locations={locations}
            onUpdateOperations={handleUpdateOperations}
            onUpdateGoods={handleUpdateGoods}
            onUpdateLocations={handleUpdateLocations}
          />
        );
      case 'reports':
        return <Reports goods={goods} operations={operations} employees={employees} clients={clients} suppliers={suppliers} orders={orders} />;
      default:
        return <Dashboard stats={stats} goods={goods} operations={operations} />;
    }
  };

  return (
    <div className="App">
      <Header
        stats={stats}
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <div className="container">
        <Navigation
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false);
          }}
          isMobileMenuOpen={isMobileMenuOpen}
          onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
        {renderTabContent()}
      </div>
      <footer>
        <div className="container">
          <p>Прототип ИС управление складом &copy; 2025 | Учебный проект для производственной практики</p>
        </div>
      </footer>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: theme === 'dark' ? '#333' : '#fff',
            color: theme === 'dark' ? '#fff' : '#333',
          },
        }}
      />
    </div>
  );
}

export default App;

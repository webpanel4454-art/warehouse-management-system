import React, { useState, useEffect } from 'react';
import type { Good, Operation, Employee, Client, Supplier, Order } from '../../types';
import DatePicker from '../ui/DatePicker';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTheme } from '../ui/ThemeContext';

interface ReportsProps {
  goods: Good[];
  operations: Operation[];
  employees?: Employee[];
  clients?: Client[];
  suppliers?: Supplier[];
  orders?: Order[];
}

const Reports: React.FC<ReportsProps> = ({ goods, operations, employees = [], clients = [], suppliers = [], orders = [] }) => {
  const { theme } = useTheme();
  const [reportType, setReportType] = useState('inventory');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState<any[]>([]);

  
  const getFilteredOperations = () => {
    if (!startDate && !endDate) return operations;

    return operations.filter(op => {
      const opDate = new Date(op.date);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;

      if (start && opDate < start) return false;
      if (end && opDate > end) return false;
      return true;
    });
  };

  const generateReport = () => {
    let data: any[] = [];
    const filteredOps = getFilteredOperations();

    if (reportType === 'inventory') {
      
      goods.forEach(good => {
        const totalValue = good.quantity * good.price;
        const status = good.quantity <= good.minQuantity ? 'Низкий' : 'Норма';

        data.push({
          parameter: good.name,
          value: `${good.quantity} ${good.unit}`,
          change: totalValue.toLocaleString('ru-RU') + ' ₽',
          trend: status
        });
      });
    } else if (reportType === 'movement') {
      
      const incomeOps = filteredOps.filter(o => o.type === 'income').length;
      const outcomeOps = filteredOps.filter(o => o.type === 'outcome').length;
      const moveOps = filteredOps.filter(o => o.type === 'move').length;

      data = [
        { parameter: 'Всего операций', value: filteredOps.length, change: '+15%', trend: 'Рост' },
        { parameter: 'Операций прихода', value: incomeOps, change: '+8%', trend: 'Рост' },
        { parameter: 'Операций расхода', value: outcomeOps, change: '+12%', trend: 'Рост' },
        { parameter: 'Операций перемещения', value: moveOps, change: '+5%', trend: 'Стабильно' }
      ];
    } else if (reportType === 'low-stock') {
      
      const lowStockGoods = goods.filter(g => g.quantity <= g.minQuantity);

      lowStockGoods.forEach(good => {
        const diff = good.minQuantity - good.quantity;
        data.push({
          parameter: good.name,
          value: `${good.quantity} из ${good.minQuantity} ${good.unit}`,
          change: `Не хватает: ${diff} ${good.unit}`,
          trend: 'Критично'
        });
      });
    } else if (reportType === 'operations') {
      
      filteredOps.forEach(op => {
        const good = goods.find(g => g.id === op.goodId);
        data.push({
          parameter: `${op.type === 'income' ? 'Приход' : op.type === 'outcome' ? 'Расход' : 'Перемещение'} ${good?.name || 'Неизвестный товар'}`,
          value: `${op.quantity} ${good?.unit || ''}`,
          change: op.document,
          trend: op.status === 'completed' ? 'Завершена' : 'Ожидает'
        });
      });
    } else if (reportType === 'employees') {
      
      employees.forEach(employee => {
        data.push({
          parameter: employee.name,
          value: employee.position,
          change: employee.department,
          trend: employee.status === 'active' ? 'Активен' : 'Неактивен'
        });
      });
    } else if (reportType === 'clients') {
      
      clients.forEach(client => {
        data.push({
          parameter: client.company,
          value: client.name,
          change: client.phone,
          trend: client.status === 'active' ? 'Активен' : 'Неактивен'
        });
      });
    } else if (reportType === 'suppliers') {
      
      suppliers.forEach(supplier => {
        data.push({
          parameter: supplier.company,
          value: supplier.name,
          change: supplier.phone,
          trend: supplier.status === 'active' ? 'Активен' : 'Неактивен'
        });
      });
    } else if (reportType === 'orders') {
      
      orders.forEach(order => {
        const employee = employees.find(e => e.id === order.employeeId);
        const counterparty = order.type === 'sale'
          ? clients.find(c => c.id === order.clientId)?.company || 'Неизвестный клиент'
          : suppliers.find(s => s.id === order.supplierId)?.company || 'Неизвестный поставщик';
        data.push({
          parameter: `${order.type === 'sale' ? 'Продажа' : 'Закупка'} ${counterparty}`,
          value: order.totalAmount.toLocaleString('ru-RU') + ' ₽',
          change: employee?.name || 'Неизвестный сотрудник',
          trend: order.status === 'completed' ? 'Завершен' : order.status === 'processing' ? 'В обработке' : order.status === 'pending' ? 'Ожидает' : 'Отменен'
        });
      });
    }

    setReportData(data);
  };

  
  const generateChartData = () => {
    const filteredOps = getFilteredOperations();

    if (reportType === 'inventory') {
      return goods.map(good => ({
        name: good.name.length > 15 ? good.name.substring(0, 15) + '...' : good.name,
        quantity: good.quantity,
        minQuantity: good.minQuantity
      }));
    } else if (reportType === 'movement') {
      const incomeOps = filteredOps.filter(o => o.type === 'income').length;
      const outcomeOps = filteredOps.filter(o => o.type === 'outcome').length;
      const moveOps = filteredOps.filter(o => o.type === 'move').length;

      return [
        { name: 'Приход', value: incomeOps, color: '#10B981' },
        { name: 'Расход', value: outcomeOps, color: '#EF4444' },
        { name: 'Перемещение', value: moveOps, color: '#3B82F6' }
      ].filter(item => item.value > 0);
    } else if (reportType === 'low-stock') {
      return goods.filter(g => g.quantity <= g.minQuantity).map(good => ({
        name: good.name.length > 15 ? good.name.substring(0, 15) + '...' : good.name,
        current: good.quantity,
        minimum: good.minQuantity
      }));
    } else if (reportType === 'operations') {
      const incomeOps = filteredOps.filter(o => o.type === 'income').length;
      const outcomeOps = filteredOps.filter(o => o.type === 'outcome').length;
      const moveOps = filteredOps.filter(o => o.type === 'move').length;

      return [
        { name: 'Приход', count: incomeOps, color: '#10B981' },
        { name: 'Расход', count: outcomeOps, color: '#EF4444' },
        { name: 'Перемещение', count: moveOps, color: '#3B82F6' }
      ];
    } else if (reportType === 'employees') {
      const activeEmployees = employees.filter(e => e.status === 'active').length;
      const inactiveEmployees = employees.filter(e => e.status === 'inactive').length;

      return [
        { name: 'Активные', count: activeEmployees, color: '#10B981' },
        { name: 'Неактивные', count: inactiveEmployees, color: '#EF4444' }
      ];
    } else if (reportType === 'clients') {
      const activeClients = clients.filter(c => c.status === 'active').length;
      const inactiveClients = clients.filter(c => c.status === 'inactive').length;

      return [
        { name: 'Активные', count: activeClients, color: '#10B981' },
        { name: 'Неактивные', count: inactiveClients, color: '#EF4444' }
      ];
    } else if (reportType === 'suppliers') {
      const activeSuppliers = suppliers.filter(s => s.status === 'active').length;
      const inactiveSuppliers = suppliers.filter(s => s.status === 'inactive').length;

      return [
        { name: 'Активные', count: activeSuppliers, color: '#10B981' },
        { name: 'Неактивные', count: inactiveSuppliers, color: '#EF4444' }
      ];
    } else if (reportType === 'orders') {
      const completedOrders = orders.filter(o => o.status === 'completed').length;
      const processingOrders = orders.filter(o => o.status === 'processing').length;
      const pendingOrders = orders.filter(o => o.status === 'pending').length;
      const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;

      return [
        { name: 'Завершенные', count: completedOrders, color: '#10B981' },
        { name: 'В обработке', count: processingOrders, color: '#F59E0B' },
        { name: 'Ожидают', count: pendingOrders, color: '#3B82F6' },
        { name: 'Отмененные', count: cancelledOrders, color: '#EF4444' }
      ];
    }

    return [];
  };

  const chartData = generateChartData();

  
  useEffect(() => {
    generateReport();
  }, [reportType, startDate, endDate, goods, operations, employees, clients, suppliers, orders]);

  const handleGenerateReport = () => {
    if (reportData.length === 0) {
      alert('Нет данных для экспорта');
      return;
    }

    
    const headers = ['Параметр', 'Значение', 'Изменение', 'Тренд'];
    const csvContent = [
      headers.join(','),
      ...reportData.map(row => [
        `"${row.parameter}"`,
        `"${row.value}"`,
        `"${row.change}"`,
        `"${row.trend}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `report_${reportType}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="reports" className="tab-content active">
      <div className="page-header">
        <h2><i className="fas fa-chart-bar"></i> Отчеты по складу</h2>
        <div>
          <button className="btn btn-primary" onClick={handleGenerateReport}>
            <i className="fas fa-file-export"></i> Сформировать отчет
          </button>
        </div>
      </div>

      <div className="form-container">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="report-type">Тип отчета</label>
            <select
              className="form-control"
              id="report-type"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="inventory">Остатки товаров</option>
              <option value="movement">Движение товаров</option>
              <option value="low-stock">Товары с низким запасом</option>
              <option value="operations">Операции за период</option>
              <option value="employees">Отчет по сотрудникам</option>
              <option value="clients">Отчет по клиентам</option>
              <option value="suppliers">Отчет по поставщикам</option>
              <option value="orders">Отчет по заказам</option>
            </select>
          </div>

          <div className="form-group">
            <label>Дата с</label>
            <DatePicker
              value={startDate}
              onChange={setStartDate}
              placeholder="Выберите начальную дату"
            />
          </div>

          <div className="form-group">
            <label>Дата по</label>
            <DatePicker
              value={endDate}
              onChange={setEndDate}
              placeholder="Выберите конечную дату"
            />
          </div>
        </div>
      </div>

      {chartData.length > 0 && (
        <div style={{ marginTop: '30px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Визуализация данных</h3>
          <ResponsiveContainer width="100%" height={400}>
            {reportType === 'movement' ? (
              <PieChart>
                <Pie
                  data={chartData as any[]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  activeShape={false}
                >
                  {chartData.map((entry: any, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#ffffff' : '#ffffff',
                    color: theme === 'dark' ? '#000000' : '#000000',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                />
              </PieChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#ffffff' : '#ccc'} />
                <XAxis
                  dataKey="name"
                  stroke={theme === 'dark' ? '#ffffff' : '#666'}
                  tick={{ fill: theme === 'dark' ? '#ffffff' : '#666' }}
                />
                <YAxis
                  stroke={theme === 'dark' ? '#ffffff' : '#666'}
                  tick={{ fill: theme === 'dark' ? '#ffffff' : '#666' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#ffffff' : '#ffffff',
                    color: theme === 'dark' ? '#000000' : '#000000',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                />
                <Legend
                  wrapperStyle={{ color: theme === 'dark' ? '#ffffff' : '#666' }}
                />
                {reportType === 'inventory' && (
                  <>
                    <Bar dataKey="quantity" fill="#10B981" name="Количество" activeBar={false} />
                    <Bar dataKey="minQuantity" fill="#F59E0B" name="Мин. количество" activeBar={false} />
                  </>
                )}
                {reportType === 'low-stock' && (
                  <>
                    <Bar dataKey="current" fill="#EF4444" name="Текущее" activeBar={false} />
                    <Bar dataKey="minimum" fill="#F59E0B" name="Минимум" activeBar={false} />
                  </>
                )}
                {reportType === 'operations' && (
                  <Bar dataKey="count" name="Количество операций" activeBar={false}>
                    {chartData.map((entry: any, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                )}
                {(reportType === 'employees' || reportType === 'clients' || reportType === 'suppliers' || reportType === 'orders') && (
                  <Bar dataKey="count" name="Количество" activeBar={false}>
                    {chartData.map((entry: any, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                )}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      <div className="table-responsive" style={{ marginTop: '30px' }}>
        <table className="data-table" id="report-table">
          <thead>
            <tr>
              <th>Параметр</th>
              <th>Значение</th>
              <th>Изменение</th>
              <th>Тренд</th>
            </tr>
          </thead>
          <tbody>
            {reportData.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '40px' }}>
                  Нет данных для отчета
                </td>
              </tr>
            ) : (
              reportData.map((item, index) => (
                <tr key={index}>
                  <td>{item.parameter}</td>
                  <td>{item.value}</td>
                  <td>{item.change}</td>
                  <td>{item.trend}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
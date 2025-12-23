import React, { useState, useMemo } from 'react';
import type { Stats, Good, Operation } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface DashboardProps {
  stats: Stats;
  goods: Good[];
  operations: Operation[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, goods, operations }) => {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const lowStockGoods = goods.filter(g => g.quantity <= g.minQuantity);

  
  const availableYears = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 5 }, (_, i) => currentYear - i);
  }, []);

  
  const chartData = useMemo(() => {
    
    const yearStart = new Date(selectedYear, 0, 1);
    const yearEnd = new Date(selectedYear, 11, 31);

    const yearOperations = operations.filter(op => {
      const opDate = new Date(op.date);
      return opDate >= yearStart && opDate <= yearEnd;
    });

    
    const monthGroups: { [key: number]: { added: number; removed: number } } = {};

    
    for (let i = 0; i < 12; i++) {
      monthGroups[i] = { added: 0, removed: 0 };
    }

    yearOperations.forEach(op => {
      const month = new Date(op.date).getMonth();
      if (op.type === 'income') {
        monthGroups[month].added += op.quantity;
      } else if (op.type === 'outcome') {
        monthGroups[month].removed += op.quantity;
      }
    });

    
    const monthNames = [
      'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
      'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'
    ];

    return Object.entries(monthGroups).map(([month, counts]) => ({
      month: parseInt(month),
      monthName: monthNames[parseInt(month)],
      added: counts.added,
      removed: counts.removed
    }));
  }, [operations, selectedYear]);

  return (
    <div id="dashboard" className="tab-content active">
      <div className="page-header">
        <h2><i className="fas fa-tachometer-alt"></i> Дашборд склада</h2>
        <div className="current-date" id="current-date">
          {new Date().toLocaleDateString('ru-RU', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>

      <div className="dashboard-cards">
        <div className="card">
          <div className="card-icon"><i className="fas fa-boxes"></i></div>
          <div className="card-title">Всего товаров на складе</div>
          <div className="card-value" id="dashboard-total-goods">{stats.totalGoods}</div>
          <div className="card-change positive"><i className="fas fa-arrow-up"></i> 12% за месяц</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-dollar-sign"></i></div>
          <div className="card-title">Общая стоимость запасов</div>
          <div className="card-value" id="dashboard-total-value">{stats.totalValue.toLocaleString('ru-RU')}<span style={{ fontSize: '1.5rem', marginLeft: '5px' }}>₽</span></div>
          <div className="card-change positive"><i className="fas fa-arrow-up"></i> 8% за месяц</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-exclamation-triangle" style={{ fontSize: '0.9em' }}></i></div>
          <div className="card-title">Товаров с низким запасом</div>
          <div className="card-value" id="dashboard-low-stock">{stats.lowStockCount}</div>
          <div className="card-change negative"><i className="fas fa-arrow-down"></i> Требуют пополнения</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-chart-line"></i></div>
          <div className="card-title">Операций за месяц</div>
          <div className="card-value" id="dashboard-operations">{stats.operationsCount}</div>
          <div className="card-change positive"><i className="fas fa-arrow-up"></i> 15% больше</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-users"></i></div>
          <div className="card-title">Сотрудников</div>
          <div className="card-value">{stats.totalEmployees}</div>
          <div className="card-change neutral"><i className="fas fa-users"></i> Активных</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-user-friends"></i></div>
          <div className="card-title">Клиентов</div>
          <div className="card-value">{stats.totalClients}</div>
          <div className="card-change positive"><i className="fas fa-arrow-up"></i> Рост базы</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-truck"></i></div>
          <div className="card-title">Поставщиков</div>
          <div className="card-value">{stats.totalSuppliers}</div>
          <div className="card-change neutral"><i className="fas fa-handshake"></i> Партнеры</div>
        </div>

        <div className="card">
          <div className="card-icon"><i className="fas fa-shopping-cart"></i></div>
          <div className="card-title">Заказов</div>
          <div className="card-value">{stats.totalOrders}</div>
          <div className="card-change positive"><i className="fas fa-arrow-up"></i> Активных</div>
        </div>
      </div>

      <div className="page-header">
        <h3><i className="fas fa-chart-area"></i> Динамика складских операций по месяцам</h3>
        <div className="chart-filters">
          <div className="form-group">
            <label>Выберите год</label>
            <select
              className="form-control"
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              style={{ width: '200px' }}
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year} год</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={500}>
          <AreaChart data={chartData} margin={{ top: 40, right: 50, left: 30, bottom: 80 }}>
            <defs>
              <linearGradient id="addedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.6}/>
                <stop offset="50%" stopColor="#34D399" stopOpacity={0.3}/>
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="removedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF4444" stopOpacity={0.6}/>
                <stop offset="50%" stopColor="#F87171" stopOpacity={0.3}/>
                <stop offset="100%" stopColor="#EF4444" stopOpacity={0.1}/>
              </linearGradient>

              <filter id="glow-added">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="glow-removed">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border-color, #e9ecef)"
              strokeOpacity={0.4}
              horizontal={true}
              vertical={true}
            />

            {/* Vertical lines for each month */}
            {Array.from({ length: 12 }, (_, i) => (
              <ReferenceLine
                key={i}
                x={i}
                stroke="var(--border-color, #dee2e6)"
                strokeWidth={2}
                strokeDasharray="2 2"
              />
            ))}

            <XAxis
              dataKey="month"
              type="number"
              domain={[0, 11]}
              ticks={Array.from({ length: 12 }, (_, i) => i)}
              tickFormatter={(value) => chartData[value]?.monthName || ''}
              fontSize={14}
              stroke="var(--text-color, #495057)"
              fontWeight={600}
              tick={{ fill: 'var(--text-color, #495057)', fontSize: 13 }}
              tickLine={{ stroke: 'var(--border-color, #dee2e6)', strokeWidth: 2 }}
              axisLine={{ stroke: 'var(--border-color, #dee2e6)', strokeWidth: 2 }}
            />

            <YAxis
              label={{
                value: '📊 Количество операций',
                angle: -90,
                position: 'insideLeft',
                style: {
                  textAnchor: 'middle',
                  fill: 'var(--text-color, #495057)',
                  fontSize: '16px',
                  fontWeight: '700'
                }
              }}
              fontSize={14}
              stroke="var(--text-color, #495057)"
              fontWeight={500}
              tick={{ fill: 'var(--text-color, #495057)', fontSize: 13 }}
              tickLine={{ stroke: 'var(--border-color, #dee2e6)', strokeWidth: 2 }}
              axisLine={{ stroke: 'var(--border-color, #dee2e6)', strokeWidth: 2 }}
            />

            <Tooltip
              contentStyle={{
                background: 'var(--card-bg, linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 249, 250, 0.98) 100%))',
                border: '2px solid var(--secondary, #667eea)',
                borderRadius: '16px',
                boxShadow: '0 12px 40px rgba(102, 126, 234, 0.25)',
                backdropFilter: 'blur(10px)',
                fontSize: '16px',
                fontWeight: '600',
                padding: '20px',
                minWidth: '220px',
                color: 'var(--text-color, #495057)'
              }}
              formatter={(value: any, name?: string) => {
                if (name === 'added') return [
                  <span style={{ color: '#10B981', fontWeight: 'bold', fontSize: '18px' }}>
                    +{value} ед.
                  </span>,
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px' }}>
                    📈 Добавлено на склад
                  </span>
                ];
                if (name === 'removed') return [
                  <span style={{ color: '#EF4444', fontWeight: 'bold', fontSize: '18px' }}>
                    -{value} ед.
                  </span>,
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px' }}>
                    📉 Убрано со склада
                  </span>
                ];
                return [value, name || ''];
              }}
              labelFormatter={(value) => {
                const monthData = chartData[value];
                return (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 'bold', color: 'var(--text-color, #495057)' }}>
                    📅 {monthData?.monthName || ''} {selectedYear}
                  </span>
                );
              }}
              cursor={{
                stroke: '#667eea',
                strokeWidth: 3,
                strokeDasharray: '8 4',
                filter: 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.5))'
              }}
            />

            <Area
              type="natural"
              dataKey="added"
              stroke="#10B981"
              strokeWidth={4}
              fill="url(#addedGradient)"
              dot={{
                fill: '#10B981',
                strokeWidth: 4,
                r: 8,
                stroke: '#fff',
                filter: 'url(#glow-added)',
                style: { filter: 'drop-shadow(0 4px 8px rgba(16, 185, 129, 0.5))' }
              }}
              activeDot={{
                r: 12,
                stroke: '#10B981',
                strokeWidth: 4,
                fill: '#fff',
                filter: 'url(#glow-added)',
                style: {
                  filter: 'drop-shadow(0 8px 16px rgba(16, 185, 129, 0.7))'
                }
              }}
              name="added"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <Area
              type="natural"
              dataKey="removed"
              stroke="#EF4444"
              strokeWidth={4}
              fill="url(#removedGradient)"
              dot={{
                fill: '#EF4444',
                strokeWidth: 4,
                r: 8,
                stroke: '#fff',
                filter: 'url(#glow-removed)',
                style: { filter: 'drop-shadow(0 4px 8px rgba(239, 68, 68, 0.5))' }
              }}
              activeDot={{
                r: 12,
                stroke: '#EF4444',
                strokeWidth: 4,
                fill: '#fff',
                filter: 'url(#glow-removed)',
                style: {
                  filter: 'drop-shadow(0 8px 16px rgba(239, 68, 68, 0.7))'
                }
              }}
              name="removed"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className="chart-legend" style={{ marginTop: '20px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '30px',
                height: '6px',
                background: 'linear-gradient(90deg, #10B981, #34D399)',
                borderRadius: '3px',
                boxShadow: '0 3px 6px rgba(16, 185, 129, 0.4)'
              }}></div>
              <span style={{ fontSize: '16px', color: 'var(--text-color, #495057)', fontWeight: '600' }}>📈 Добавлено на склад</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '30px',
                height: '6px',
                background: 'linear-gradient(90deg, #EF4444, #F87171)',
                borderRadius: '3px',
                boxShadow: '0 3px 6px rgba(239, 68, 68, 0.4)'
              }}></div>
              <span style={{ fontSize: '16px', color: 'var(--text-color, #495057)', fontWeight: '600' }}>📉 Убрано со склада</span>
            </div>
          </div>
        </div>
      </div>

      <div className="page-header">
        <h3><i className="fas fa-exclamation-circle"></i> Критически низкие запасы</h3>
      </div>

      <div className="table-responsive">
        <table className="data-table" id="low-stock-table">
          <thead>
            <tr>
              <th>Товар</th>
              <th>Артикул</th>
              <th>Текущий запас</th>
              <th>Минимальный</th>
              <th>Разница</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {lowStockGoods.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>Нет товаров с низким запасом</td>
              </tr>
            ) : (
              lowStockGoods.map(good => {
                const diff = good.minQuantity - good.quantity;
                let status = '';
                if (diff <= 2) {
                  status = '<span class="badge badge-warning"><i class="fas fa-exclamation-circle"></i> Внимание</span>';
                } else {
                  status = '<span class="badge badge-danger"><i class="fas fa-exclamation-triangle"></i> Критично</span>';
                }

                return (
                  <tr key={good.id}>
                    <td>{good.name}</td>
                    <td>{good.article}</td>
                    <td>{good.quantity} {good.unit}</td>
                    <td>{good.minQuantity} {good.unit}</td>
                    <td>{diff} {good.unit}</td>
                    <td dangerouslySetInnerHTML={{ __html: status }}></td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
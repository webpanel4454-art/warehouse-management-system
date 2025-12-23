const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.get('/api/goods', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, article, category, unit, quantity, min_quantity AS "minQuantity", price, supplier, description FROM goods ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/goods', async (req, res) => {
  const { name, article, category, unit, quantity, minQuantity, price, supplier, description } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO goods (name, article, category, unit, quantity, min_quantity, price, supplier, description) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [name, article, category, unit, quantity, minQuantity, price, supplier, description]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/goods/:id', async (req, res) => {
  const { id } = req.params;
  const { name, article, category, unit, quantity, minQuantity, price, supplier, description } = req.body;
  try {
    const result = await pool.query(
      'UPDATE goods SET name=$1, article=$2, category=$3, unit=$4, quantity=$5, min_quantity=$6, price=$7, supplier=$8, description=$9 WHERE id=$10 RETURNING *',
      [name, article, category, unit, quantity, minQuantity, price, supplier, description, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/goods/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM goods WHERE id=$1', [id]);
    res.json({ message: 'Good deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/locations', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, code, zone, type, capacity, current_good AS "currentGood", current_quantity AS "currentQuantity", status FROM locations ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/locations', async (req, res) => {
  const { code, zone, type, capacity, currentGood, currentQuantity, status } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO locations (code, zone, type, capacity, current_good, current_quantity, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [code, zone, type, capacity, currentGood, currentQuantity, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/locations/:id', async (req, res) => {
  const { id } = req.params;
  const { code, zone, type, capacity, currentGood, currentQuantity, status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE locations SET code=$1, zone=$2, type=$3, capacity=$4, current_good=$5, current_quantity=$6, status=$7 WHERE id=$8 RETURNING *',
      [code, zone, type, capacity, currentGood, currentQuantity, status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/locations/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM locations WHERE id=$1', [id]);
    res.json({ message: 'Location deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/operations', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, type, date, document, good_id AS "goodId", quantity, location_id AS "locationId", responsible, status, notes FROM operations ORDER BY date DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/operations', async (req, res) => {
  const { type, date, document, goodId, quantity, locationId, responsible, status, notes } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO operations (type, date, document, good_id, quantity, location_id, responsible, status, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [type, date, document, goodId, quantity, locationId, responsible, status, notes]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/operations/:id', async (req, res) => {
  const { id } = req.params;
  const { type, date, document, goodId, quantity, locationId, responsible, status, notes } = req.body;
  try {
    const result = await pool.query(
      'UPDATE operations SET type=$1, date=$2, document=$3, good_id=$4, quantity=$5, location_id=$6, responsible=$7, status=$8, notes=$9 WHERE id=$10 RETURNING *',
      [type, date, document, goodId, quantity, locationId, responsible, status, notes, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/operations/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM operations WHERE id=$1', [id]);
    res.json({ message: 'Operation deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/employees', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, position, department, phone, email, hire_date AS "hireDate", status FROM employees ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/employees', async (req, res) => {
  const { name, position, department, phone, email, hireDate, status } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO employees (name, position, department, phone, email, hire_date, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, position, department, phone, email, hireDate, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/employees/:id', async (req, res) => {
  const { id } = req.params;
  const { name, position, department, phone, email, hireDate, status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE employees SET name=$1, position=$2, department=$3, phone=$4, email=$5, hire_date=$6, status=$7 WHERE id=$8 RETURNING *',
      [name, position, department, phone, email, hireDate, status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/employees/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM employees WHERE id=$1', [id]);
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/clients', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, company, phone, email, address, contact_person AS "contactPerson", status FROM clients ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/clients', async (req, res) => {
  const { name, company, phone, email, address, contactPerson, status } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO clients (name, company, phone, email, address, contact_person, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, company, phone, email, address, contactPerson, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/clients/:id', async (req, res) => {
  const { id } = req.params;
  const { name, company, phone, email, address, contactPerson, status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE clients SET name=$1, company=$2, phone=$3, email=$4, address=$5, contact_person=$6, status=$7 WHERE id=$8 RETURNING *',
      [name, company, phone, email, address, contactPerson, status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/clients/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM clients WHERE id=$1', [id]);
    res.json({ message: 'Client deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/suppliers', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, company, phone, email, address, contact_person AS "contactPerson", status FROM suppliers ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/suppliers', async (req, res) => {
  const { name, company, phone, email, address, contactPerson, status } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO suppliers (name, company, phone, email, address, contact_person, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, company, phone, email, address, contactPerson, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/suppliers/:id', async (req, res) => {
  const { id } = req.params;
  const { name, company, phone, email, address, contactPerson, status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE suppliers SET name=$1, company=$2, phone=$3, email=$4, address=$5, contact_person=$6, status=$7 WHERE id=$8 RETURNING *',
      [name, company, phone, email, address, contactPerson, status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/suppliers/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM suppliers WHERE id=$1', [id]);
    res.json({ message: 'Supplier deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, type, client_id AS "clientId", supplier_id AS "supplierId", employee_id AS "employeeId", date, status, total_amount AS "totalAmount", notes FROM orders ORDER BY date DESC');
    const orders = result.rows;
    for (let order of orders) {
      const itemsResult = await pool.query('SELECT id, good_id AS "goodId", quantity, price, total FROM order_items WHERE order_id = $1', [order.id]);
      order.items = itemsResult.rows;
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  const { type, clientId, supplierId, employeeId, date, status, totalAmount, items, notes } = req.body;
  try {
    const orderResult = await pool.query(
      'INSERT INTO orders (type, client_id, supplier_id, employee_id, date, status, total_amount, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [type, clientId, supplierId, employeeId, date, status, totalAmount, notes]
    );
    const order = orderResult.rows[0];
    for (let item of items) {
      await pool.query(
        'INSERT INTO order_items (order_id, good_id, quantity, price, total) VALUES ($1, $2, $3, $4, $5)',
        [order.id, item.goodId, item.quantity, item.price, item.total]
      );
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/orders/:id', async (req, res) => {
  const { id } = req.params;
  const { type, clientId, supplierId, employeeId, date, status, totalAmount, items, notes } = req.body;
  try {
    const orderResult = await pool.query(
      'UPDATE orders SET type=$1, client_id=$2, supplier_id=$3, employee_id=$4, date=$5, status=$6, total_amount=$7, notes=$8 WHERE id=$9 RETURNING *',
      [type, clientId, supplierId, employeeId, date, status, totalAmount, notes, id]
    );
    const order = orderResult.rows[0];
    await pool.query('DELETE FROM order_items WHERE order_id = $1', [id]);
    for (let item of items) {
      await pool.query(
        'INSERT INTO order_items (order_id, good_id, quantity, price, total) VALUES ($1, $2, $3, $4, $5)',
        [id, item.goodId, item.quantity, item.price, item.total]
      );
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/orders/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM order_items WHERE order_id = $1', [id]);
    await pool.query('DELETE FROM orders WHERE id=$1', [id]);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const goodsResult = await pool.query('SELECT COUNT(*) as "totalGoods", SUM(quantity * price) as "totalValue" FROM goods');
    const locationsResult = await pool.query('SELECT COUNT(*) as "totalLocations" FROM locations');
    const lowStockResult = await pool.query('SELECT COUNT(*) as "lowStockCount" FROM goods WHERE quantity <= min_quantity');
    const operationsResult = await pool.query('SELECT COUNT(*) as "operationsCount" FROM operations WHERE DATE(date) = CURRENT_DATE');
    const employeesResult = await pool.query('SELECT COUNT(*) as "totalEmployees" FROM employees');
    const clientsResult = await pool.query('SELECT COUNT(*) as "totalClients" FROM clients');
    const suppliersResult = await pool.query('SELECT COUNT(*) as "totalSuppliers" FROM suppliers');
    const ordersResult = await pool.query('SELECT COUNT(*) as "totalOrders" FROM orders');

    const stats = {
      totalGoods: parseInt(goodsResult.rows[0].totalGoods),
      totalLocations: parseInt(locationsResult.rows[0].totalLocations),
      lowStockCount: parseInt(lowStockResult.rows[0].lowStockCount),
      totalValue: parseFloat(goodsResult.rows[0].totalValue) || 0,
      operationsCount: parseInt(operationsResult.rows[0].operationsCount),
      totalEmployees: parseInt(employeesResult.rows[0].totalEmployees),
      totalClients: parseInt(clientsResult.rows[0].totalClients),
      totalSuppliers: parseInt(suppliersResult.rows[0].totalSuppliers),
      totalOrders: parseInt(ordersResult.rows[0].totalOrders),
    };
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Сервер запущен на порту ${process.env.PORT}`);
});
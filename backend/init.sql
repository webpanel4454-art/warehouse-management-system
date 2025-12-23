CREATE TABLE IF NOT EXISTS goods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  article VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(255),
  unit VARCHAR(50) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  min_quantity INT NOT NULL DEFAULT 0,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  supplier VARCHAR(255),
  description TEXT
);

CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  zone VARCHAR(100),
  type VARCHAR(50),
  capacity INT NOT NULL DEFAULT 0,
  current_good VARCHAR(255),
  current_quantity INT NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'empty' CHECK (status IN ('active', 'partial', 'empty'))
);

CREATE TABLE IF NOT EXISTS operations (
  id SERIAL PRIMARY KEY,
  type VARCHAR(20) NOT NULL CHECK (type IN ('income', 'outcome', 'move')),
  date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  document VARCHAR(255),
  good_id INT REFERENCES goods(id) ON DELETE CASCADE,
  quantity INT NOT NULL,
  location_id INT REFERENCES locations(id) ON DELETE SET NULL,
  responsible VARCHAR(255),
  status VARCHAR(20) NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'pending')),
  notes TEXT
);

CREATE TABLE IF NOT EXISTS employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  position VARCHAR(255),
  department VARCHAR(255),
  phone VARCHAR(20),
  email VARCHAR(255) UNIQUE,
  hire_date DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive'))
);

CREATE TABLE IF NOT EXISTS clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(20),
  email VARCHAR(255) UNIQUE,
  address TEXT,
  contact_person VARCHAR(255),
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive'))
);

CREATE TABLE IF NOT EXISTS suppliers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(20),
  email VARCHAR(255) UNIQUE,
  address TEXT,
  contact_person VARCHAR(255),
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive'))
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  type VARCHAR(20) NOT NULL CHECK (type IN ('purchase', 'sale')),
  client_id INT REFERENCES clients(id) ON DELETE SET NULL,
  supplier_id INT REFERENCES suppliers(id) ON DELETE SET NULL,
  employee_id INT REFERENCES employees(id) ON DELETE SET NULL,
  date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
  total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id) ON DELETE CASCADE,
  good_id INT REFERENCES goods(id) ON DELETE CASCADE,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  total DECIMAL(10,2) NOT NULL
);
export interface Good {
  id: number;
  name: string;
  article: string;
  category: string;
  unit: string;
  quantity: number;
  minQuantity: number;
  price: number;
  supplier: string;
  description: string;
}

export interface Location {
  id: number;
  code: string;
  zone: string;
  type: string;
  capacity: number;
  currentGood: string;
  currentQuantity: number;
  status: 'active' | 'partial' | 'empty';
}

export interface Operation {
  id: number;
  type: 'income' | 'outcome' | 'move';
  date: string;
  document: string;
  goodId: number;
  quantity: number;
  locationId: number;
  responsible: string;
  status: 'completed' | 'pending';
  notes?: string;
}

export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  phone: string;
  email: string;
  hireDate: string;
  status: 'active' | 'inactive';
}

export interface Client {
  id: number;
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  contactPerson: string;
  status: 'active' | 'inactive';
}

export interface Supplier {
  id: number;
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  contactPerson: string;
  status: 'active' | 'inactive';
}

export interface Order {
  id: number;
  type: 'purchase' | 'sale';
  clientId?: number;
  supplierId?: number;
  employeeId: number;
  date: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  totalAmount: number;
  items: OrderItem[];
  notes?: string;
}

export interface OrderItem {
  id: number;
  goodId: number;
  quantity: number;
  price: number;
  total: number;
}

export interface Stats {
  totalGoods: number;
  totalLocations: number;
  lowStockCount: number;
  totalValue: number;
  operationsCount: number;
  totalEmployees: number;
  totalClients: number;
  totalSuppliers: number;
  totalOrders: number;
}
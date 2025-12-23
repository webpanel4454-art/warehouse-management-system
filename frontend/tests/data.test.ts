import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  formatDate,
  loadFromLocalStorage,
  saveToLocalStorage,
  initializeData,
  initialGoods,
  initialLocations,
  initialOperations,
  initialEmployees,
  initialClients,
  initialSuppliers,
  initialOrders
} from './data';

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('Data Utilities', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorageMock.clear();
  });

  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date(2023, 0, 15); 
      expect(formatDate(date)).toBe('2023-01-15');
    });

    it('pads single digit month and day', () => {
      const date = new Date(2023, 8, 5); 
      expect(formatDate(date)).toBe('2023-09-05');
    });
  });

  describe('loadFromLocalStorage', () => {
    it('returns default value when localStorage is empty', () => {
      localStorageMock.getItem.mockReturnValue(null);
      const result = loadFromLocalStorage('test-key', 'default');
      expect(result).toBe('default');
      expect(localStorageMock.getItem).toHaveBeenCalledWith('test-key');
    });

    it('returns parsed JSON when localStorage has data', () => {
      const data = { test: 'value' };
      localStorageMock.getItem.mockReturnValue(JSON.stringify(data));
      const result = loadFromLocalStorage('test-key', 'default');
      expect(result).toEqual(data);
    });

    it('returns default value when JSON parsing fails', () => {
      localStorageMock.getItem.mockReturnValue('invalid json');
      const result = loadFromLocalStorage('test-key', 'default');
      expect(result).toBe('default');
    });
  });

  describe('saveToLocalStorage', () => {
    it('saves data to localStorage', () => {
      const data = { test: 'value' };
      saveToLocalStorage('test-key', data);
      expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', JSON.stringify(data));
    });

    it('handles save errors gracefully', () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage quota exceeded');
      });
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      saveToLocalStorage('test-key', { test: 'value' });
      expect(consoleSpy).toHaveBeenCalledWith('Failed to save to localStorage:', expect.any(Error));
      consoleSpy.mockRestore();
    });
  });

  describe('initializeData', () => {
    it('initializes data with default values when localStorage is empty', () => {
      localStorageMock.getItem.mockReturnValue(null);
      const data = initializeData();

      expect(data.goods).toEqual(initialGoods);
      expect(data.locations).toEqual(initialLocations);
      expect(data.operations).toEqual(initialOperations);
      expect(data.employees).toEqual(initialEmployees);
      expect(data.clients).toEqual(initialClients);
      expect(data.suppliers).toEqual(initialSuppliers);
      expect(data.orders).toEqual(initialOrders);
    });

    it('loads existing data from localStorage', () => {
      const existingGoods = [{ id: 1, name: 'Existing Good', article: 'EX001', category: 'Test', unit: 'pcs', quantity: 10, minQuantity: 5, price: 100, supplier: 'Test', description: 'Test' }];
      localStorageMock.getItem.mockImplementation((key) => {
        if (key === 'warehouse-goods') return JSON.stringify(existingGoods);
        return null;
      });

      const data = initializeData();
      expect(data.goods).toEqual(existingGoods);
    });

    it('saves initial data to localStorage when not exists', () => {
      localStorageMock.getItem.mockReturnValue(null);
      initializeData();

      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-goods', JSON.stringify(initialGoods));
      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-locations', JSON.stringify(initialLocations));
      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-operations', JSON.stringify(initialOperations));
      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-employees', JSON.stringify(initialEmployees));
      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-clients', JSON.stringify(initialClients));
      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-suppliers', JSON.stringify(initialSuppliers));
      expect(localStorageMock.setItem).toHaveBeenCalledWith('warehouse-orders', JSON.stringify(initialOrders));
    });
  });
});
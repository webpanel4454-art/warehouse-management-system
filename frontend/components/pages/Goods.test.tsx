import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Goods from './Goods';
import type { Good } from '../../types';

vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
  },
}));

Object.defineProperty(window, 'confirm', {
  writable: true,
  value: vi.fn(() => true),
});

const mockGoods: Good[] = [
  {
    id: 1,
    name: 'Test Good 1',
    article: 'ART001',
    category: 'Category 1',
    unit: 'pcs',
    quantity: 10,
    minQuantity: 5,
    price: 100,
    supplier: 'Supplier 1',
    description: 'Description 1',
  },
  {
    id: 2,
    name: 'Test Good 2',
    article: 'ART002',
    category: 'Category 2',
    unit: 'kg',
    quantity: 3,
    minQuantity: 5,
    price: 200,
    supplier: 'Supplier 2',
    description: 'Description 2',
  },
];

describe('Goods Component', () => {
  it('renders goods table with correct data', () => {
    const mockOnUpdateGoods = vi.fn();
    render(<Goods goods={mockGoods} onUpdateGoods={mockOnUpdateGoods} />);

    expect(screen.getByText('Test Good 1')).toBeInTheDocument();
    expect(screen.getByText('ART001')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('100 ₽')).toBeInTheDocument();
  });

  it('filters goods based on search term', () => {
    const mockOnUpdateGoods = vi.fn();
    render(<Goods goods={mockGoods} onUpdateGoods={mockOnUpdateGoods} />);

    const searchInput = screen.getByPlaceholderText('Поиск по названию товара');
    fireEvent.change(searchInput, { target: { value: 'Test Good 1' } });

    expect(screen.getByText('Test Good 1')).toBeInTheDocument();
    expect(screen.queryByText('Test Good 2')).not.toBeInTheDocument();
  });

  it('opens add good modal when add button is clicked', () => {
    const mockOnUpdateGoods = vi.fn();
    render(<Goods goods={mockGoods} onUpdateGoods={mockOnUpdateGoods} />);

    const addButton = screen.getByText('Добавить товар');
    fireEvent.click(addButton);

    
    
  });

  it('shows low stock badge for goods below min quantity', () => {
    const mockOnUpdateGoods = vi.fn();
    render(<Goods goods={mockGoods} onUpdateGoods={mockOnUpdateGoods} />);

    expect(screen.getByText('Низкий запас')).toBeInTheDocument();
    expect(screen.getByText('В норме')).toBeInTheDocument();
  });

  it('calls onUpdateGoods when deleting a good', async () => {
    const mockOnUpdateGoods = vi.fn();
    render(<Goods goods={mockGoods} onUpdateGoods={mockOnUpdateGoods} />);

    const deleteButton = screen.getAllByRole('button', { name: /trash/i })[0];
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(mockOnUpdateGoods).toHaveBeenCalledWith([mockGoods[1]]);
    });
  });
});
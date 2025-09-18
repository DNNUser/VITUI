import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from './App';
import { fetchProducts } from './services/api';
import type { Product } from './types/product';

// Mock the API
vi.mock('./services/api', () => ({
  fetchProducts: vi.fn(),
}));

const mockFetchProducts = vi.mocked(fetchProducts);

const mockProducts: Product[] = [
  {
    id: 'prod_0001',
    name: 'Solace 15',
    category: 'Oil',
    brand: 'Southern Leaf',
    price: 29151,
    isNew: false,
  },
  {
    id: 'prod_0002',
    name: 'Zenith 27',
    category: 'Flower',
    brand: 'MediGreen',
    price: 19731,
    isNew: true,
  },
  {
    id: 'prod_0003',
    name: 'Grinder Pro',
    category: 'Accessories',
    brand: 'Tasmanian Botanics',
    price: 25026,
    isNew: true,
  },
];

describe('App', () => {
  beforeEach(() => {
    mockFetchProducts.mockResolvedValue(mockProducts);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('loading app', async () => {
    render(<App />);

    expect(screen.getByText('Loading prod...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Solace 15')).toBeInTheDocument();
    });

    expect(screen.getByText('Zenith 27')).toBeInTheDocument();
    expect(screen.getByText('Grinder Pro')).toBeInTheDocument();
  });

  it('show new checkbox', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Solace 15')).toBeInTheDocument();
    });

    const checkbox = screen.getByLabelText('Show only new products');
    await userEvent.click(checkbox);

    expect(screen.queryByText('Solace 15')).not.toBeInTheDocument();
    expect(screen.getByText('Zenith 27')).toBeInTheDocument();
    expect(screen.getByText('Grinder Pro')).toBeInTheDocument();
  });
});

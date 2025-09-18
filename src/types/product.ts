export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  isNew: boolean;
  tags?: string[];
}

export type ViewMode = 'admin' | 'doctor';

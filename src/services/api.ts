import type { Product } from '../types/product';

export const fetchProducts = async (params?: { q?: string; view?: string }): Promise<Product[]> => {
  
  //get url of site
  const url = new URL('/api/products', window.location.origin);

 //add params
  if (params?.q) url.searchParams.set('q', params.q);
  if (params?.view) url.searchParams.set('view', params.view);

 //call api node part
  try {
    const response = await fetch(url.toString());
   
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    const data = await response.json();
    console.log('data:', data);
    return data;
  } catch (error) {
    console.error('error:', error);
    throw error;
  }
};

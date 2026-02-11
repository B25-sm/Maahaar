import { api } from './api';

export type Gunas = 'sattva' | 'rajas' | 'tamas';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  guna: Gunas;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  cookId: string;
  cookName: string;
  inspectorId?: string;
  rating?: number;
  batchId: string;
  availableQty: number;
  expiresAt: string;
}

export interface DishFilters {
  guna?: Gunas;
  spiceLevel?: number;
  minPrice?: number;
  maxPrice?: number;
}

export async function getDishes(pincode: string, filters?: DishFilters): Promise<Dish[]> {
  const { data } = await api.get<Dish[]>('/dishes', { params: { pincode, ...filters } });
  return data;
}

export async function getDishById(id: string): Promise<Dish> {
  const { data } = await api.get<Dish>(`/dishes/${id}`);
  return data;
}

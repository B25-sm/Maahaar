export type Role = 'customer' | 'cook' | 'inspector' | 'delivery' | 'admin';

export interface Batch {
  id: string;
  dishId: string;
  dishName: string;
  quantity: number;
  availableQty: number;
  expiresAt: string;
  status: 'pending_inspection' | 'approved' | 'rejected' | 'sold_out';
  cookId: string;
}

export interface Order {
  id: string;
  items: { dishId: string; name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryPartnerId?: string;
  estimatedDelivery?: string;
  createdAt: string;
}

export type MenuCategory =
  | 'Starters'
  | 'Soups'
  | 'Main Course (Veg)'
  | 'Main Course (Non-Veg)'
  | 'Breads'
  | 'Rice & Biryani'
  | 'Desserts'
  | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  isVeg: boolean;
  description?: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface OrderInfo {
  tableNumber: string;
  customerName: string;
  waiterName: string;
  orderDate: Date;
  orderId: string;
}

export interface BillSummaryData {
  subtotal: number;
  cgst: number;   // 2.5%
  sgst: number;   // 2.5%
  serviceCharge: number; // 10% optional
  discount: number;
  total: number;
}

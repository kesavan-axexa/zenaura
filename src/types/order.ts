/** Contracts for the future prepaid order flow. Nothing implements these yet. */
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type OrderStatus = "awaiting-payment" | "confirmed" | "packed" | "shipped" | "delivered" | "cancelled";

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customer: { name: string; email: string; phone: string; address: string };
  items: OrderItem[];
  amount: number;
  /** Prepaid is the only method: Cash on Delivery is not offered. */
  paymentMethod: "prepaid";
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
}

export interface OrderService {
  createOrder(input: Pick<Order, "customer" | "items">): Promise<Order>;
  getOrder(id: string): Promise<Order | null>;
}

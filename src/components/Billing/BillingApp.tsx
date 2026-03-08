import React, { useState, useCallback, useMemo } from 'react';
import { MenuItem, CartItem, OrderInfo, BillSummaryData } from './types';
import { MenuPanel } from './MenuPanel';
import { CartPanel } from './CartPanel';
import { BillSummary } from './BillSummary';
import './BillingApp.css';

let orderCounter = 1;

function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `SG${y}${m}${d}${String(orderCounter++).padStart(4, '0')}`;
}

function newOrderInfo(): OrderInfo {
  return {
    tableNumber: '',
    customerName: '',
    waiterName: '',
    orderDate: new Date(),
    orderId: generateOrderId(),
  };
}

function computeBill(items: CartItem[], serviceChargeEnabled: boolean, discountPercent: number): BillSummaryData {
  const subtotal = items.reduce((sum, { menuItem, quantity }) => sum + menuItem.price * quantity, 0);
  const cgst = subtotal * 0.025;
  const sgst = subtotal * 0.025;
  const serviceCharge = serviceChargeEnabled ? subtotal * 0.1 : 0;
  const taxedTotal = subtotal + cgst + sgst + serviceCharge;
  const discount = taxedTotal * (discountPercent / 100);
  const total = taxedTotal - discount;
  return { subtotal, cgst, sgst, serviceCharge, discount, total };
}

export const BillingApp: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderInfo, setOrderInfo] = useState<OrderInfo>(newOrderInfo);
  const [serviceChargeEnabled, setServiceChargeEnabled] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);

  const bill = useMemo(
    () => computeBill(cart, serviceChargeEnabled, discountPercent),
    [cart, serviceChargeEnabled, discountPercent],
  );

  const handleAddItem = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItem.id === item.id);
      if (existing) {
        return prev.map(c => c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  }, []);

  const handleIncrease = useCallback((id: string) => {
    setCart(prev => prev.map(c => c.menuItem.id === id ? { ...c, quantity: c.quantity + 1 } : c));
  }, []);

  const handleDecrease = useCallback((id: string) => {
    setCart(prev => {
      const item = prev.find(c => c.menuItem.id === id);
      if (!item) return prev;
      if (item.quantity === 1) return prev.filter(c => c.menuItem.id !== id);
      return prev.map(c => c.menuItem.id === id ? { ...c, quantity: c.quantity - 1 } : c);
    });
  }, []);

  const handleRemove = useCallback((id: string) => {
    setCart(prev => prev.filter(c => c.menuItem.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    if (cart.length > 0 && window.confirm('Clear all items from cart?')) {
      setCart([]);
    }
  }, [cart.length]);

  const handleNewOrder = useCallback(() => {
    if (window.confirm('Start a new order? Current order will be cleared.')) {
      setCart([]);
      setOrderInfo(newOrderInfo());
      setServiceChargeEnabled(false);
      setDiscountPercent(0);
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="billing-app">
      {/* Header */}
      <header className="billing-header">
        <div className="billing-header-title">
          <span style={{ fontSize: 28 }}>🍛</span>
          <div>
            <h1>Spice Garden</h1>
            <span>Restaurant Billing System</span>
          </div>
        </div>
        <div style={{ fontSize: 13, opacity: 0.85, textAlign: 'right' }}>
          <div style={{ fontWeight: 700 }}>Bill #{orderInfo.orderId}</div>
          <div>{orderInfo.orderDate.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      </header>

      {/* Order info bar */}
      <div className="billing-order-bar">
        <div>
          <label>Table No.</label>
          <input
            placeholder="e.g. T-04"
            value={orderInfo.tableNumber}
            onChange={e => setOrderInfo(o => ({ ...o, tableNumber: e.target.value }))}
          />
        </div>
        <div>
          <label>Customer</label>
          <input
            placeholder="Name (optional)"
            value={orderInfo.customerName}
            onChange={e => setOrderInfo(o => ({ ...o, customerName: e.target.value }))}
          />
        </div>
        <div>
          <label>Waiter</label>
          <input
            placeholder="Waiter name"
            value={orderInfo.waiterName}
            onChange={e => setOrderInfo(o => ({ ...o, waiterName: e.target.value }))}
          />
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          {cartCount > 0 && (
            <div style={{
              background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8,
              padding: '4px 12px', fontSize: 13, color: '#b91c1c', fontWeight: 700,
            }}>
              🛒 {cartCount} item{cartCount !== 1 ? 's' : ''} | ₹{bill.total.toFixed(2)}
            </div>
          )}
        </div>
      </div>

      {/* Main content — 3 columns */}
      <div className="billing-main">
        {/* Menu */}
        <div className="billing-panel">
          <div className="billing-panel-header">
            <span>📋</span> Menu
          </div>
          <MenuPanel onAddItem={handleAddItem} />
        </div>

        {/* Cart */}
        <div className="billing-panel">
          <div className="billing-panel-header">
            <span>🛒</span> Current Order
            {cartCount > 0 && (
              <span style={{
                marginLeft: 'auto', background: '#b91c1c', color: '#fff',
                borderRadius: 12, fontSize: 11, fontWeight: 700,
                padding: '1px 8px',
              }}>
                {cartCount}
              </span>
            )}
          </div>
          <CartPanel
            items={cart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
            onClearCart={handleClearCart}
          />
        </div>

        {/* Bill */}
        <div className="billing-panel">
          <div className="billing-panel-header">
            <span>🧾</span> Bill Summary
          </div>
          <BillSummary
            orderInfo={orderInfo}
            items={cart}
            bill={bill}
            serviceChargeEnabled={serviceChargeEnabled}
            discountPercent={discountPercent}
            onToggleServiceCharge={() => setServiceChargeEnabled(v => !v)}
            onDiscountChange={setDiscountPercent}
            onPrint={handlePrint}
            onNewOrder={handleNewOrder}
          />
        </div>
      </div>
    </div>
  );
};

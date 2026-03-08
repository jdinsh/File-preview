import React from 'react';
import { CartItem } from './types';

interface CartPanelProps {
  items: CartItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

const VEG_ICON = () => (
  <span title="Veg" style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 14, height: 14, border: '1.5px solid #22c55e', borderRadius: 2, flexShrink: 0,
  }}>
    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'block' }} />
  </span>
);

const NON_VEG_ICON = () => (
  <span title="Non-Veg" style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 14, height: 14, border: '1.5px solid #ef4444', borderRadius: 2, flexShrink: 0,
  }}>
    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', display: 'block' }} />
  </span>
);

export const CartPanel: React.FC<CartPanelProps> = ({
  items, onIncrease, onDecrease, onRemove, onClearCart,
}) => {
  if (items.length === 0) {
    return (
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: 32, color: '#9ca3af',
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Cart is empty</div>
        <div style={{ fontSize: 13, marginTop: 4 }}>Add items from the menu</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 16px', borderBottom: '1px solid #e5e7eb',
      }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
          {items.reduce((sum, i) => sum + i.quantity, 0)} items
        </span>
        <button
          onClick={onClearCart}
          style={{
            fontSize: 12, color: '#ef4444', background: 'none', border: 'none',
            cursor: 'pointer', fontWeight: 600, padding: '2px 6px',
          }}
        >
          Clear All
        </button>
      </div>

      {/* Items */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {items.map(({ menuItem, quantity }) => (
          <div
            key={menuItem.id}
            style={{
              padding: '10px 16px', borderBottom: '1px solid #f3f4f6',
              display: 'flex', alignItems: 'center', gap: 10,
            }}
          >
            {menuItem.isVeg ? <VEG_ICON /> : <NON_VEG_ICON />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {menuItem.name}
              </div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>
                ₹{menuItem.price} × {quantity} = <strong style={{ color: '#111827' }}>₹{menuItem.price * quantity}</strong>
              </div>
            </div>
            {/* Quantity controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                onClick={() => onDecrease(menuItem.id)}
                style={qtyBtnStyle}
              >
                −
              </button>
              <span style={{ width: 22, textAlign: 'center', fontSize: 14, fontWeight: 700 }}>
                {quantity}
              </span>
              <button
                onClick={() => onIncrease(menuItem.id)}
                style={{ ...qtyBtnStyle, background: '#b91c1c', color: '#fff', borderColor: '#b91c1c' }}
              >
                +
              </button>
            </div>
            <button
              onClick={() => onRemove(menuItem.id)}
              title="Remove item"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#9ca3af', fontSize: 16, padding: '2px 4px', lineHeight: 1,
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
              onMouseLeave={e => (e.currentTarget.style.color = '#9ca3af')}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const qtyBtnStyle: React.CSSProperties = {
  width: 26, height: 26, borderRadius: 6, border: '1px solid #d1d5db',
  background: '#f9fafb', cursor: 'pointer', fontSize: 16, lineHeight: '1',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontWeight: 700, padding: 0,
};

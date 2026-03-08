import React, { useRef } from 'react';
import { CartItem, OrderInfo, BillSummaryData } from './types';

interface BillSummaryProps {
  orderInfo: OrderInfo;
  items: CartItem[];
  bill: BillSummaryData;
  serviceChargeEnabled: boolean;
  discountPercent: number;
  onToggleServiceCharge: () => void;
  onDiscountChange: (v: number) => void;
  onPrint: () => void;
  onNewOrder: () => void;
}

const Row: React.FC<{ label: string; value: string; bold?: boolean; highlight?: boolean; large?: boolean }> = ({
  label, value, bold, highlight, large,
}) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: highlight ? '10px 0' : '5px 0',
    borderTop: highlight ? '1.5px solid #e5e7eb' : undefined,
    borderBottom: highlight ? '1.5px solid #e5e7eb' : undefined,
    marginTop: highlight ? 4 : 0,
  }}>
    <span style={{
      fontSize: large ? 16 : 13,
      fontWeight: bold ? 700 : 400,
      color: highlight ? '#b91c1c' : '#374151',
    }}>
      {label}
    </span>
    <span style={{
      fontSize: large ? 18 : 13,
      fontWeight: bold ? 700 : 500,
      color: highlight ? '#b91c1c' : '#111827',
    }}>
      {value}
    </span>
  </div>
);

export const BillSummary: React.FC<BillSummaryProps> = ({
  orderInfo, items, bill, serviceChargeEnabled, discountPercent,
  onToggleServiceCharge, onDiscountChange, onPrint, onNewOrder,
}) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) {
    return (
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: 32, color: '#9ca3af',
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🧾</div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>No bill yet</div>
        <div style={{ fontSize: 13, marginTop: 4 }}>Add items to generate bill</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Printable area */}
      <div
        ref={printRef}
        id="bill-print-area"
        style={{ flex: 1, overflowY: 'auto', padding: '16px' }}
      >
        {/* Restaurant header */}
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#b91c1c', letterSpacing: 1 }}>
            🍛 Spice Garden
          </div>
          <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
            Authentic Indian Cuisine
          </div>
          <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>
            12, MG Road, Bangalore – 560001 | +91 98765 43210
          </div>
          <div style={{ fontSize: 11, color: '#9ca3af' }}>GSTIN: 29AAAAA0000A1Z5</div>
        </div>

        <div style={{ borderTop: '1.5px dashed #d1d5db', borderBottom: '1.5px dashed #d1d5db', padding: '8px 0', marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#374151' }}>
            <span><strong>Bill No:</strong> {orderInfo.orderId}</span>
            <span><strong>Table:</strong> {orderInfo.tableNumber}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#374151', marginTop: 4 }}>
            <span><strong>Customer:</strong> {orderInfo.customerName || '—'}</span>
            <span><strong>Waiter:</strong> {orderInfo.waiterName || '—'}</span>
          </div>
          <div style={{ fontSize: 12, color: '#374151', marginTop: 4 }}>
            <strong>Date:</strong> {orderInfo.orderDate.toLocaleString('en-IN', {
              day: '2-digit', month: 'short', year: 'numeric',
              hour: '2-digit', minute: '2-digit',
            })}
          </div>
        </div>

        {/* Items table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, marginBottom: 12 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ textAlign: 'left', padding: '4px 0', color: '#6b7280', fontWeight: 600 }}>#</th>
              <th style={{ textAlign: 'left', padding: '4px 4px', color: '#6b7280', fontWeight: 600 }}>Item</th>
              <th style={{ textAlign: 'center', padding: '4px 0', color: '#6b7280', fontWeight: 600 }}>Qty</th>
              <th style={{ textAlign: 'right', padding: '4px 0', color: '#6b7280', fontWeight: 600 }}>Rate</th>
              <th style={{ textAlign: 'right', padding: '4px 0', color: '#6b7280', fontWeight: 600 }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ menuItem, quantity }, idx) => (
              <tr key={menuItem.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '5px 0', color: '#9ca3af' }}>{idx + 1}</td>
                <td style={{ padding: '5px 4px', color: '#111827', fontWeight: 500 }}>{menuItem.name}</td>
                <td style={{ padding: '5px 0', textAlign: 'center', color: '#374151' }}>{quantity}</td>
                <td style={{ padding: '5px 0', textAlign: 'right', color: '#374151' }}>₹{menuItem.price}</td>
                <td style={{ padding: '5px 0', textAlign: 'right', fontWeight: 600, color: '#111827' }}>
                  ₹{menuItem.price * quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 8 }}>
          <Row label="Subtotal" value={`₹${bill.subtotal.toFixed(2)}`} />
          <Row label="CGST (2.5%)" value={`₹${bill.cgst.toFixed(2)}`} />
          <Row label="SGST (2.5%)" value={`₹${bill.sgst.toFixed(2)}`} />
          {serviceChargeEnabled && (
            <Row label="Service Charge (10%)" value={`₹${bill.serviceCharge.toFixed(2)}`} />
          )}
          {bill.discount > 0 && (
            <Row label={`Discount (${discountPercent}%)`} value={`− ₹${bill.discount.toFixed(2)}`} />
          )}
          <Row label="TOTAL" value={`₹${bill.total.toFixed(2)}`} bold highlight large />
        </div>

        {/* Controls (not printed) */}
        <div className="no-print" style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer', color: '#374151' }}>
            <input
              type="checkbox"
              checked={serviceChargeEnabled}
              onChange={onToggleServiceCharge}
              style={{ width: 15, height: 15, cursor: 'pointer', accentColor: '#b91c1c' }}
            />
            Include Service Charge (10%)
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <label style={{ fontSize: 13, color: '#374151', whiteSpace: 'nowrap' }}>
              Discount (%):
            </label>
            <input
              type="number"
              min={0}
              max={50}
              step={1}
              value={discountPercent}
              onChange={e => onDiscountChange(Number(e.target.value))}
              style={{
                width: 60, padding: '4px 8px', borderRadius: 6, border: '1px solid #d1d5db',
                fontSize: 13, textAlign: 'center',
              }}
            />
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="no-print" style={{
        padding: '12px 16px', borderTop: '1px solid #e5e7eb',
        display: 'flex', gap: 8,
      }}>
        <button
          onClick={onPrint}
          style={{
            flex: 1, padding: '10px 0', borderRadius: 8, border: 'none',
            background: '#b91c1c', color: '#fff', fontSize: 14, fontWeight: 700,
            cursor: 'pointer', transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#991b1b')}
          onMouseLeave={e => (e.currentTarget.style.background = '#b91c1c')}
        >
          🖨️ Print Bill
        </button>
        <button
          onClick={onNewOrder}
          style={{
            flex: 1, padding: '10px 0', borderRadius: 8, border: '1.5px solid #b91c1c',
            background: '#fff', color: '#b91c1c', fontSize: 14, fontWeight: 700,
            cursor: 'pointer', transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fef2f2'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; }}
        >
          + New Order
        </button>
      </div>
    </div>
  );
};

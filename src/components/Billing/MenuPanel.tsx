import React, { useState } from 'react';
import { MenuItem, MenuCategory } from './types';
import { MENU_ITEMS, CATEGORIES } from './menuData';

interface MenuPanelProps {
  onAddItem: (item: MenuItem) => void;
}

const VEG_DOT = () => (
  <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: '#22c55e', border: '1px solid #16a34a', marginRight: 4, flexShrink: 0 }} />
);

const NON_VEG_DOT = () => (
  <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: '#ef4444', border: '1px solid #dc2626', marginRight: 4, flexShrink: 0 }} />
);

const SPICE_COLORS: Record<string, string> = {
  Mild: '#f59e0b',
  Medium: '#f97316',
  Hot: '#ef4444',
};

export const MenuPanel: React.FC<MenuPanelProps> = ({ onAddItem }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Starters');
  const [search, setSearch] = useState('');

  const filteredItems = search.trim()
    ? MENU_ITEMS.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.description?.toLowerCase().includes(search.toLowerCase()))
      )
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Search bar */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>
        <input
          type="text"
          placeholder="Search dishes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db',
            fontSize: 14, outline: 'none', boxSizing: 'border-box',
            background: '#f9fafb',
          }}
        />
      </div>

      {/* Category tabs */}
      {!search.trim() && (
        <div style={{
          display: 'flex', overflowX: 'auto', padding: '8px 12px', gap: 6,
          borderBottom: '1px solid #e5e7eb', flexShrink: 0,
          scrollbarWidth: 'none',
        }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '6px 14px', borderRadius: 20, whiteSpace: 'nowrap',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                background: activeCategory === cat ? '#b91c1c' : '#f3f4f6',
                color: activeCategory === cat ? '#fff' : '#374151',
                transition: 'all 0.15s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Menu items list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {filteredItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 16px', color: '#9ca3af', fontSize: 14 }}>
            No dishes found
          </div>
        ) : (
          filteredItems.map(item => (
            <div
              key={item.id}
              style={{
                display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                padding: '10px 16px', borderBottom: '1px solid #f3f4f6',
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#fef2f2')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ flex: 1, minWidth: 0, marginRight: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                  {item.isVeg ? <VEG_DOT /> : <NON_VEG_DOT />}
                  <span style={{ fontWeight: 600, fontSize: 14, color: '#111827' }}>{item.name}</span>
                  {item.spiceLevel && (
                    <span style={{
                      fontSize: 10, padding: '1px 6px', borderRadius: 10,
                      background: SPICE_COLORS[item.spiceLevel] + '22',
                      color: SPICE_COLORS[item.spiceLevel],
                      fontWeight: 600, marginLeft: 2,
                    }}>
                      {item.spiceLevel}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p style={{ fontSize: 12, color: '#6b7280', margin: 0, lineHeight: 1.4 }}>
                    {item.description}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>
                  ₹{item.price}
                </span>
                <button
                  onClick={() => onAddItem(item)}
                  style={{
                    padding: '4px 12px', borderRadius: 6, border: 'none', cursor: 'pointer',
                    background: '#b91c1c', color: '#fff', fontSize: 12, fontWeight: 600,
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#991b1b')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#b91c1c')}
                >
                  + Add
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

import { useState } from 'react';
import { MUX_COLORS, MUX_NAMES } from '../data/transmitters';

const ALL_MUX = Object.keys(MUX_COLORS);
const ISLANDS = ['all', 'Jawa', 'Sumatera', 'Kalimantan', 'Sulawesi', 'Bali', 'Papua', 'Lombok', 'Timor', 'Maluku'];
const ISLAND_LABELS = {
  all: 'All Islands', Jawa: 'Jawa', Sumatera: 'Sumatera',
  Kalimantan: 'Kalimantan', Sulawesi: 'Sulawesi', Bali: 'Bali',
  Papua: 'Papua', Lombok: 'NTB', Timor: 'NTT', Maluku: 'Maluku',
};

export default function Sidebar({
  transmitters, selectedId, onSelect,
  activeIsland, onIslandChange,
  activeMux, onMuxToggle,
  searchQuery, onSearchChange,
  isOpen, setIsOpen,
}) {
  const getPrimaryColor = (tx) => {
    const order = ALL_MUX;
    for (const m of order) {
      if (tx.mux.includes(m) && activeMux.has(m)) return MUX_COLORS[m];
    }
    const first = tx.mux[0];
    return first ? MUX_COLORS[first] : '#888';
  };

  return (
    <>
      <aside 
        className={`sidebar-panel ${!isOpen ? 'sidebar-panel-closed' : ''}`} 
        style={{
          width: isOpen ? 'var(--sidebar-width)' : 0,
          background: 'var(--surface)',
          borderRight: isOpen ? '1px solid var(--border)' : 'none',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          flexShrink: 0,
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          zIndex: 10,
          minWidth: 0,
        }}
      >
        {/* Header (Search Area) */}
        <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 12, letterSpacing: 0.5 }}>
            Explore Transmitters
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', fontSize: 16 }}>🔍</span>
            <input
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="Search city or province..."
              style={{
                width: '100%',
                background: 'var(--surface2)',
                border: '1px solid var(--border)',
                borderRadius: 24,
                color: 'var(--text)',
                fontSize: 'var(--fs-sm)',
                padding: '12px 16px 12px 40px',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--md-sys-color-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
            />
          </div>
        </div>

        {/* Scrollable Filters & List */}
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 24 }}>
          {/* Island Filter */}
          <div style={{ padding: '16px 16px' }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 10 }}>
              Island Filter
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ISLANDS.map(island => (
                <button 
                  key={island} 
                  onClick={() => onIslandChange(island)} 
                  className={`m3-chip ${activeIsland === island ? 'active' : ''}`}
                >
                  {ISLAND_LABELS[island]}
                </button>
              ))}
            </div>
          </div>

          {/* MUX Filter */}
          <div style={{ padding: '8px 16px 16px' }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 10 }}>
              MUX Operator
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ALL_MUX.map(mux => {
                const c = MUX_COLORS[mux];
                const isActive = activeMux.has(mux);
                return (
                  <button 
                    key={mux} 
                    onClick={() => onMuxToggle(mux)} 
                    className="m3-chip"
                    style={{
                      borderColor: isActive ? c : 'var(--border)',
                      background: isActive ? `${c}22` : 'transparent',
                      color: isActive ? c : 'var(--text-dim)',
                    }}
                  >
                    {mux}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ height: 1, background: 'var(--border)', margin: '0 16px' }} />

          {/* Station Count */}
          <div style={{ padding: '16px 16px 8px' }}>
            <span style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase' }}>
              Results ({transmitters.length})
            </span>
          </div>

          {/* List */}
          <div>
            {transmitters.length === 0 ? (
              <div style={{ padding: 32, textAlign: 'center', fontSize: 'var(--fs-sm)', color: 'var(--text-dim)' }}>
                No transmitters match your filters.
              </div>
            ) : transmitters.map(tx => {
              const color = getPrimaryColor(tx);
              const isActive = tx.id === selectedId;
              return (
                <div 
                  key={tx.id} 
                  onClick={() => onSelect(tx.id)} 
                  style={{
                    padding: '12px 16px',
                    margin: '4px 12px',
                    borderRadius: 12,
                    cursor: 'pointer',
                    background: isActive ? 'var(--md-sys-color-primary-container)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    transition: 'background 0.2s',
                  }}
                >
                  <div style={{
                    width: 12, height: 12, borderRadius: '50%',
                    background: color,
                    flexShrink: 0,
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ 
                      fontSize: 'var(--fs-base)', 
                      fontWeight: 600, 
                      color: isActive ? 'var(--md-sys-color-on-primary-container)' : 'var(--text)',
                      whiteSpace: 'nowrap', 
                      overflow: 'hidden', 
                      textOverflow: 'ellipsis' 
                    }}>
                      {tx.city}
                    </div>
                    <div style={{ 
                      fontSize: 'var(--fs-xs)', 
                      color: isActive ? 'var(--md-sys-color-on-primary-container)' : 'var(--text-dim)',
                      opacity: isActive ? 0.8 : 1,
                      marginTop: 2 
                    }}>
                      {tx.province}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 10, 
                    color: isActive ? 'var(--md-sys-color-on-primary-container)' : 'var(--text-dim)',
                    background: isActive ? 'rgba(255,255,255,0.1)' : 'var(--surface2)', 
                    borderRadius: 6, padding: '2px 8px', fontWeight: 600
                  }}>
                    {tx.mux.length} MUX
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Toggle button - Desktop only */}
    </>
  );
}


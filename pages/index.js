import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { TRANSMITTERS, MUX_COLORS } from '../data/transmitters';
import Sidebar from '../components/Sidebar';
import DetailPanel from '../components/DetailPanel';

// Leaflet must be loaded client-side only
const MapView = dynamic(() => import('../components/MapView'), { ssr: false });

const ALL_MUX = new Set(Object.keys(MUX_COLORS));

export default function Home() {
  const [selectedId, setSelectedId] = useState(null);
  const [flyToId, setFlyToId] = useState(null);
  const [activeIsland, setActiveIsland] = useState('all');
  const [activeMux, setActiveMux] = useState(new Set(ALL_MUX));
  const [searchQuery, setSearchQuery] = useState('');

  // Derived filtered list
  const filteredTransmitters = useMemo(() => {
    return TRANSMITTERS.filter(tx => {
      if (activeIsland !== 'all' && tx.island !== activeIsland) return false;
      if (!tx.mux.some(m => activeMux.has(m))) return false;
      const q = searchQuery.toLowerCase();
      if (q && !tx.city.toLowerCase().includes(q) && !tx.province.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activeIsland, activeMux, searchQuery]);

  const selectedTx = TRANSMITTERS.find(t => t.id === selectedId) || null;

  function handleSelect(id) {
    setSelectedId(id);
    setFlyToId(id);
  }

  function handleClose() {
    setSelectedId(null);
  }

  function handleMuxToggle(mux) {
    setActiveMux(prev => {
      const next = new Set(prev);
      if (next.has(mux)) {
        if (next.size > 1) next.delete(mux);
      } else {
        next.add(mux);
      }
      return next;
    });
  }

  const asoCount = TRANSMITTERS.filter(t => t.status === 'ASO Complete').length;
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <>
      <Head>
        <title>SinyalTV — Indonesia DVB-T2 Signal Coverage Map</title>
        <meta name="description" content="Interactive map of Indonesia's DVB-T2 digital TV signal coverage, transmitter stations, MUX operators, and channel availability." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg)' }}>
        {/* Scrim for mobile */}
        <div 
          className={`mobile-scrim ${isSidebarOpen ? 'active' : ''}`} 
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* ── HEADER ── */}
        <header className="header-compact" style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '0 16px',
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 1000,
          position: 'relative',
        }}>
          {/* Logo & Menu Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button 
              className="show-mobile"
              onClick={() => setIsSidebarOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text)',
                fontSize: 24,
                cursor: 'pointer',
                display: 'none', // Shown via CSS in globals.css or media query here
                padding: 8,
              }}
            >☰</button>
            <style jsx>{`
              @media (max-width: 768px) {
                button.show-mobile { display: block !important; }
              }
            `}</style>

            <div style={{
              width: 40, height: 40,
              background: 'var(--md-sys-color-primary-container)',
              borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20,
            }}>📡</div>
            <div>
              <div style={{ fontSize: 'var(--fs-md)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--md-sys-color-primary)' }}>
                SinyalTV
              </div>
              <div className="hide-mobile" style={{ fontSize: 10, color: 'var(--text-dim)', letterSpacing: 1, textTransform: 'uppercase', fontWeight: 500 }}>
                DVB-T2 Indonesia
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-compact" style={{ display: 'flex', gap: 'clamp(8px, 2vw, 24px)', alignItems: 'center' }}>
            {[
              { num: TRANSMITTERS.length, label: 'TX' },
              { num: 34, label: 'Prov' },
              { num: asoCount, label: 'ASO' },
            ].map(({ num, label }, i) => (
              <div key={label} style={{ display: 'flex', gap: 'clamp(8px, 1.5vw, 16px)', alignItems: 'center' }}>
                {i > 0 && <div className="hide-mobile" style={{ width: 1, height: 24, background: 'var(--border)' }} />}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--fs-base)', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: 9, color: 'var(--text-dim)', letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 2, fontWeight: 600 }}>{label}</div>
                </div>
              </div>
            ))}
            <div className="hide-mobile" style={{
              background: 'var(--md-sys-color-secondary-container)',
              color: 'var(--md-sys-color-on-secondary-container)',
              fontSize: 10, padding: '4px 12px', borderRadius: 20, fontWeight: 600,
            }}>
              Active
            </div>
          </div>
        </header>

        {/* ── BODY ── */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
          <Sidebar
            transmitters={filteredTransmitters}
            selectedId={selectedId}
            onSelect={(id) => {
              handleSelect(id);
              setIsSidebarOpen(false);
            }}
            activeIsland={activeIsland}
            onIslandChange={setActiveIsland}
            activeMux={activeMux}
            onMuxToggle={handleMuxToggle}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
          />

          {/* Sidebar Toggle Button - Desktop only */}
          <button
            className="hide-mobile"
            onClick={() => setIsSidebarOpen(v => !v)}
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              left: isSidebarOpen ? 'var(--sidebar-width)' : 0,
              width: 28,
              height: 56,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderLeft: 'none',
              borderRadius: '0 12px 12px 0',
              color: 'var(--text)',
              cursor: 'pointer',
              zIndex: 600,
              transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '4px 0 8px rgba(0,0,0,0.3)',
              fontSize: 12,
              flexShrink: 0,
            }}
          >
            {isSidebarOpen ? '❮' : '❯'}
          </button>

          <MapView
            transmitters={filteredTransmitters}
            selectedId={selectedId}
            onSelect={handleSelect}
            flyToId={flyToId}
          />

          {selectedTx && (
            <DetailPanel tx={selectedTx} onClose={handleClose} />
          )}
        </div>
      </div>
    </>
  );
}


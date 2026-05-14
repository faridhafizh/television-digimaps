import { MUX_COLORS, MUX_NAMES } from '../data/transmitters';

export default function DetailPanel({ tx, onClose }) {
  if (!tx) return null;

  return (
    <div className="detail-panel-responsive" style={{
      position: 'absolute',
      bottom: 24,
      right: 24,
      width: 360,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 24,
      zIndex: 1100,
      overflow: 'hidden',
      boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Mobile Handle */}
      <div className="show-mobile" style={{ 
        width: 32, height: 4, background: 'var(--border)', 
        borderRadius: 2, margin: '12px auto 0', display: 'none' 
      }} />
      <style jsx>{`
        @media (max-width: 768px) {
          .show-mobile { display: block !important; }
        }
      `}</style>

      {/* Header */}
      <div style={{ padding: '24px 20px 16px', borderBottom: '1px solid var(--border)', position: 'relative' }}>
        <div style={{ fontSize: 'var(--fs-lg)', fontWeight: 700, color: 'var(--text)', lineHeight: 1.2 }}>{tx.city}</div>
        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-dim)', fontWeight: 500, textTransform: 'uppercase', marginTop: 4, letterSpacing: 0.5 }}>
          {tx.province} · {tx.island}
        </div>
        <div style={{
          position: 'absolute', top: 24, right: 20,
          background: 'var(--md-sys-color-primary-container)',
          color: 'var(--md-sys-color-on-primary-container)',
          fontSize: 10, padding: '4px 10px', borderRadius: 8, fontWeight: 700, letterSpacing: 0.5,
        }}>
          {tx.status}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '20px', flex: 1, overflowY: 'auto' }}>
        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          {[
            { label: 'Coverage',  val: `~${tx.coverageKm} km`, icon: '📡' },
            { label: 'TX Power',  val: tx.power, icon: '⚡' },
            { label: 'Frequency', val: tx.frequency, icon: '📶' },
            { label: 'Channels',  val: `${tx.channels.length} Ch`, icon: '📺' },
          ].map(({ label, val, icon }) => (
            <div key={label} style={{ background: 'var(--surface2)', padding: '12px', borderRadius: 12 }}>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4, letterSpacing: 0.5 }}>
                {label}
              </div>
              <div style={{ fontSize: 'var(--fs-base)', fontWeight: 700, color: 'var(--md-sys-color-primary)' }}>{val}</div>
            </div>
          ))}
        </div>

        {/* MUX operators */}
        <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12, letterSpacing: 0.5 }}>
          MUX Operators
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {tx.mux.map(m => {
            const c = MUX_COLORS[m];
            return (
              <span key={m} style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '6px 12px', borderRadius: 20,
                border: `1px solid ${c}44`, background: `${c}11`, color: c,
              }}>
                {MUX_NAMES[m] || m}
              </span>
            );
          })}
        </div>

        {/* Channels */}
        <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12, letterSpacing: 0.5 }}>
          Available Channels
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8,
          maxHeight: 180, overflowY: 'auto',
          paddingRight: 4,
        }}>
          {tx.channels.map(ch => (
            <div key={ch} style={{
              fontSize: 11,
              color: 'var(--text)', background: 'var(--surface2)',
              borderRadius: 8, padding: '8px 12px',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              fontWeight: 500,
            }}>
              {ch}
            </div>
          ))}
        </div>

        <button 
          onClick={onClose} 
          className="m3-button-elevated"
          style={{
            width: '100%',
            marginTop: 24,
            padding: '14px',
            fontSize: 'var(--fs-sm)',
            borderRadius: 24,
          }}
        >
          Close Detail
        </button>
      </div>
    </div>
  );
}


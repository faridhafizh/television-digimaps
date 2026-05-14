import { useEffect, useRef, useState } from 'react';
import { MUX_COLORS } from '../data/transmitters';

const TILES = {
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attr: '© OpenStreetMap © CARTO',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attr: '© Esri',
  },
};

export default function MapView({
  transmitters,
  selectedId,
  onSelect,
  flyToId,
}) {
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const layerMarkers = useRef(null);
  const layerCircles = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef([]);
  const circlesRef = useRef([]);

  const [showCoverage, setShowCoverage] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [tileMode, setTileMode] = useState('dark');

  // ── Init map ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (leafletMap.current) return;

    let isMounted = true;

    import('leaflet').then(L => {
      if (!isMounted || leafletMap.current) return;

      // Fix default icon path issue in Next.js
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current, {
        center: [-2.5, 118],
        zoom: 5,
        zoomControl: false,
      });

      L.control.zoom({ position: 'bottomleft' }).addTo(map);

      const tile = L.tileLayer(TILES.dark.url, {
        attribution: TILES.dark.attr,
        subdomains: 'abcd',
        maxZoom: 19,
      });
      tile.addTo(map);
      tileLayerRef.current = tile;

      layerCircles.current = L.layerGroup().addTo(map);
      layerMarkers.current = L.layerGroup().addTo(map);

      leafletMap.current = map;
      renderLayers(L);
    });

    return () => {
      isMounted = false;
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);


  // ── Re-render when filters/selection change ───────────────────────────────
  useEffect(() => {
    if (!leafletMap.current) return;
    import('leaflet').then(L => renderLayers(L));
  }, [transmitters, selectedId, showCoverage, showMarkers]);

  // ── Fly to selected ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!leafletMap.current || !flyToId) return;
    const tx = transmitters.find(t => t.id === flyToId);
    if (tx) {
      leafletMap.current.flyTo([tx.lat, tx.lng], 9, { duration: 1.2 });
    }
  }, [flyToId]);

  // ── Toggle tile ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (!leafletMap.current || !tileLayerRef.current) return;
    import('leaflet').then(L => {
      leafletMap.current.removeLayer(tileLayerRef.current);
      const t = TILES[tileMode];
      const newTile = L.tileLayer(t.url, {
        attribution: t.attr,
        subdomains: 'abcd',
        maxZoom: 19,
      });
      newTile.addTo(leafletMap.current);
      newTile.setZIndex(-1);
      tileLayerRef.current = newTile;
    });
  }, [tileMode]);

  function getPrimaryColor(tx) {
    const order = Object.keys(MUX_COLORS);
    for (const m of order) {
      if (tx.mux.includes(m)) return MUX_COLORS[m];
    }
    return '#888';
  }

  function renderLayers(L) {
    layerMarkers.current.clearLayers();
    layerCircles.current.clearLayers();
    markersRef.current = [];
    circlesRef.current = [];

    transmitters.forEach(tx => {
      const color = getPrimaryColor(tx);
      const isSelected = tx.id === selectedId;

      // Coverage circle
      if (showCoverage) {
        const circle = L.circle([tx.lat, tx.lng], {
          radius: tx.coverageKm * 1000,
          color,
          fillColor: color,
          fillOpacity: 0.07,
          weight: 1,
          opacity: 0.3,
        });
        circle.addTo(layerCircles.current);
        circlesRef.current.push(circle);
      }

      // Custom marker
      if (showMarkers) {
        const size = isSelected ? 18 : 13;
        const html = `
          <div style="
            width:${size}px;height:${size}px;
            background:${color};border-radius:50%;
            border:${isSelected ? '3px solid white' : '2px solid rgba(255,255,255,0.3)'};
            box-shadow:0 0 ${isSelected ? 16 : 8}px ${color}${isSelected ? 'cc' : '66'};
            cursor:pointer;
          "></div>`;

        const icon = L.divIcon({
          html,
          className: '',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        });

        const marker = L.marker([tx.lat, tx.lng], { icon })
          .addTo(layerMarkers.current)
          .on('click', () => onSelect(tx.id));

        marker.bindTooltip(`
          <div style="font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:13px;font-weight:700;">${tx.city}</div>
          <div style="font-family:ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Monaco, Consolas, monospace;font-size:9px;color:#6a8aaa;margin-top:2px;">${tx.province}</div>
          <div style="font-family:ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Monaco, Consolas, monospace;font-size:9px;color:#00e5ff;margin-top:4px;">${tx.mux.length} MUX · ${tx.channels.length} Ch</div>
        `, { direction: 'top', offset: [0, -8] });


        markersRef.current.push(marker);
      }
    });
  }

  function resetView() {
    if (leafletMap.current) {
      leafletMap.current.flyTo([-2.5, 118], 5, { duration: 1.5 });
    }
  }

  return (
    <div style={{ flex: 1, position: 'relative' }}>
      {/* Map */}
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />

      {/* Stats bar */}
      <div className="map-stats-mobile" style={{
        position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 1, background: 'var(--border)',
        borderRadius: 24, overflow: 'hidden', zIndex: 500, pointerEvents: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
      }}>
        {[
          { label: 'Visible', val: transmitters.length },
          { label: 'DVB-T2', val: 'Active' },
          { label: 'UHF', val: '478–694' },
        ].map(({ label, val }) => (
          <div key={label} style={{
            background: 'var(--surface)', padding: '6px 16px',
            fontSize: 10,
            color: 'var(--text-dim)', letterSpacing: 0.5, whiteSpace: 'nowrap',
            display: 'flex', alignItems: 'center', gap: 6
          }}>
            <span style={{ fontWeight: 600, color: 'var(--text-dim)' }}>{label}</span>
            <span style={{ color: 'var(--md-sys-color-primary)', fontWeight: 700 }}>{val}</span>
          </div>
        ))}
      </div>

      {/* Controls - FAB Style */}
      <div style={{
        position: 'absolute', bottom: 100, right: 16,
        display: 'flex', flexDirection: 'column', gap: 10, zIndex: 500,
      }}>
        {[
          { label: '◎', title: 'Coverage', active: showCoverage, onClick: () => setShowCoverage(v => !v) },
          { label: '●', title: 'Markers', active: showMarkers, onClick: () => setShowMarkers(v => !v) },
          { label: '🗺', title: 'Satellite', active: tileMode === 'satellite', onClick: () => setTileMode(m => m === 'dark' ? 'satellite' : 'dark') },
          { label: '⌂', title: 'Home', active: false, onClick: resetView },
        ].map(btn => (
          <button key={btn.title} title={btn.title} onClick={btn.onClick} style={{
            width: 48, height: 48,
            background: btn.active ? 'var(--md-sys-color-primary-container)' : 'var(--surface)',
            border: btn.active ? 'none' : '1px solid var(--border)',
            borderRadius: 16,
            color: btn.active ? 'var(--md-sys-color-on-primary-container)' : 'var(--text)',
            cursor: 'pointer', fontSize: 20,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          }}>
            {btn.label}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="legend-mobile hide-mobile" style={{
        position: 'absolute', top: 16, left: 16,
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 16, padding: '16px', zIndex: 400,
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        width: 180,
      }}>
        <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12, letterSpacing: 0.5 }}>
          Map Legend
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--md-sys-color-primary)', opacity: 0.5, flexShrink: 0 }} />
          <div style={{ fontSize: 11, color: 'var(--text)' }}>Coverage Area</div>
        </div>
        {Object.entries(MUX_COLORS).map(([key, color]) => {
          const names = {
            TVRI: 'TVRI Publik', MNC: 'MNC Vision', EMTEK: 'Emtek / SCM',
            MG: 'Media Group', VIVA: 'Viva Media', TRANS: 'Trans Media',
            KG: 'KG Media', RKT: 'Rajawali',
          };
          return (
            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: color, flexShrink: 0 }} />
              <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{names[key] || key}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

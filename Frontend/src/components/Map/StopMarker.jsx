import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

const createStopIcon = (sequence) => {
  return L.divIcon({
    className: 'stop-custom-marker',
    html: `
      <div class="stop-marker-icon">
        <div class="stop-marker-body" style="display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:bold;">
          ${sequence !== undefined ? sequence : ''}
        </div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14],
  });
};

export const StopMarker = ({ stop, sequence, onSelectFrom, onSelectTo }) => {
  const coords = stop.location?.coordinates;
  if (!coords || coords.length < 2) return null;

  const lat = coords[1];
  const lng = coords[0];

  return (
    <Marker position={[lat, lng]} icon={createStopIcon(sequence)}>
      <Popup>
        <div style={{ minWidth: '180px', padding: '2px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <MapPin size={16} color="#10b981" />
            <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{stop.name}</strong>
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
            {stop.routes?.length ? `${stop.routes.length} Transit Routes Pass Here` : 'Transit Stop'}
          </div>

          {(onSelectFrom || onSelectTo) && (
            <div style={{ display: 'flex', gap: '6px' }}>
              {onSelectFrom && (
                <button
                  type="button"
                  onClick={() => onSelectFrom(stop)}
                  style={{
                    flex: 1,
                    padding: '5px 8px',
                    fontSize: '0.75rem',
                    background: 'rgba(6, 182, 212, 0.2)',
                    border: '1px solid #06b6d4',
                    color: '#06b6d4',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  Set as From
                </button>
              )}
              {onSelectTo && (
                <button
                  type="button"
                  onClick={() => onSelectTo(stop)}
                  style={{
                    flex: 1,
                    padding: '5px 8px',
                    fontSize: '0.75rem',
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1px solid #10b981',
                    color: '#10b981',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  Set as To
                </button>
              )}
            </div>
          )}
        </div>
      </Popup>
    </Marker>
  );
};

export default StopMarker;

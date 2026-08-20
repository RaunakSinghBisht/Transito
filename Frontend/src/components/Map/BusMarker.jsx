import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';
import { Navigation, Users } from 'lucide-react';
import Button from '../UI/Button';
import Badge from '../UI/Badge';

// Create custom animated Leaflet DivIcon for buses
const createBusIcon = (bus) => {
  const isSelected = !!bus.isSelected;
  return L.divIcon({
    className: 'bus-custom-marker',
    html: `
      <div class="bus-marker-icon">
        <div class="bus-marker-pulse" style="background: ${bus.color || 'rgba(6, 182, 212, 0.4)'};"></div>
        <div class="bus-marker-body" style="background: ${bus.color ? `linear-gradient(135deg, ${bus.color}, #3b82f6)` : 'linear-gradient(135deg, #06b6d4, #3b82f6)'}; border-color: ${isSelected ? '#f59e0b' : '#ffffff'};">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 6v6"></path>
            <path d="M15 6v6"></path>
            <path d="M2 12h19.6"></path>
            <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"></path>
            <circle cx="7" cy="18" r="2"></circle>
            <circle cx="15" cy="18" r="2"></circle>
          </svg>
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -22],
  });
};

export const BusMarker = ({ bus, onTrack }) => {
  const navigate = useNavigate();

  const coordinates = bus.currentLocation?.coordinates;
  if (!coordinates || coordinates.length < 2) return null;

  const lat = coordinates[1];
  const lng = coordinates[0];

  const handleTrackClick = () => {
    if (onTrack) {
      onTrack(bus);
    } else {
      navigate(`/route/${bus.routeId}/track?busId=${bus._id}`);
    }
  };

  return (
    <Marker position={[lat, lng]} icon={createBusIcon(bus)}>
      <Popup>
        <div style={{ minWidth: '220px', padding: '4px 0' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontWeight: 800, fontSize: '1rem', color: '#06b6d4', letterSpacing: '-0.02em' }}>
              {bus.busNumber || 'Bus ' + bus._id}
            </span>
            <Badge variant="success" size="sm" pulse>
              LIVE
            </Badge>
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            {bus.routeName || 'Public Transit Express'}
          </div>

          {/* Metrics */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '8px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '10px',
            }}
          >
            <div>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)' }}>Speed</span>
              <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}>{bus.speed || 28} km/h</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)' }}>Next Stop</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                {bus.nextStop || 'Approaching'}
              </strong>
            </div>
          </div>

          {/* Occupancy */}
          {bus.occupancy && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
              <Users size={14} color="#f59e0b" />
              <span>Crowd: <strong>{bus.occupancy}</strong></span>
            </div>
          )}

          {/* Track CTA */}
          <Button variant="primary" size="sm" fullWidth icon={Navigation} onClick={handleTrackClick}>
            Track This Bus
          </Button>
        </div>
      </Popup>
    </Marker>
  );
};

export default BusMarker;

import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const createUserLocationIcon = () => {
  return L.divIcon({
    className: 'user-loc-marker',
    html: `
      <div style="position:relative;display:flex;align-items:center;justify-content:center;">
        <div style="position:absolute;width:32px;height:32px;border-radius:50%;background:rgba(59,130,246,0.35);animation:busPulse 2s infinite ease-out;"></div>
        <div style="width:16px;height:16px;border-radius:50%;background:#3b82f6;border:3px solid #ffffff;box-shadow:0 0 10px rgba(59,130,246,0.8);"></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

export const UserLocationMarker = ({ location }) => {
  if (!location || !location.lat || !location.lng) return null;

  return (
    <Marker position={[location.lat, location.lng]} icon={createUserLocationIcon()}>
      <Popup>
        <div style={{ padding: '4px' }}>
          <strong style={{ color: '#3b82f6' }}>You are here</strong>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
            GPS accuracy: ~{location.accuracy || 10}m
          </p>
        </div>
      </Popup>
    </Marker>
  );
};

export default UserLocationMarker;

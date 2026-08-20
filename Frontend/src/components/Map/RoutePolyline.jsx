import { Polyline } from 'react-leaflet';

export const RoutePolyline = ({ coordinates = [], color = '#06b6d4' }) => {
  if (!coordinates || coordinates.length <= 1) return null;

  return (
    <>
      {/* Background Glow Polyline */}
      <Polyline
        positions={coordinates}
        pathOptions={{
          color: color,
          weight: 8,
          opacity: 0.35,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />
      {/* Foreground Crisp Polyline */}
      <Polyline
        positions={coordinates}
        pathOptions={{
          color: color,
          weight: 4,
          opacity: 0.95,
          dashArray: '8, 8',
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />
    </>
  );
};

export default RoutePolyline;

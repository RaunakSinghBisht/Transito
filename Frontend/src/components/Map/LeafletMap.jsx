import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import BusMarker from './BusMarker';
import StopMarker from './StopMarker';
import RoutePolyline from './RoutePolyline';
import UserLocationMarker from './UserLocationMarker';

// Repositions the map view smoothly when center or bounds change
const MapViewController = ({ center, zoom, bounds }) => {
  const map = useMap();

  useEffect(() => {
    if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15, animate: true });
    } else if (center) {
      map.flyTo(center, zoom || 14, { duration: 1.2 });
    }
  }, [map, center, zoom, bounds]);

  return null;
};

export const LeafletMap = ({
  center = [30.3205, 78.0375], // Default city center
  zoom = 13,
  buses = [],
  stops = [],
  selectedRoute = null,
  userLocation = null,
  onSelectFromStop,
  onSelectToStop,
  onTrackBus,
  className = '',
  style = {},
}) => {
  // Compute route coordinates for polyline rendering
  const polylineCoords = useMemo(() => {
    if (selectedRoute && selectedRoute.stopDetails?.length) {
      return selectedRoute.stopDetails
        .map((s) => s.location?.coordinates)
        .filter((c) => c && c.length >= 2)
        .map((c) => [c[1], c[0]]); // [lat, lng]
    }
    return [];
  }, [selectedRoute]);

  const mapBounds = useMemo(() => {
    return polylineCoords.length > 1 ? polylineCoords : null;
  }, [polylineCoords]);

  return (
    <div className={`transito-map-wrapper ${className}`} style={{ width: '100%', height: '100%', position: 'relative', ...style }}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        zoomControl={false}
        className="dark-tiles"
        style={{ width: '100%', height: '100%' }}
      >
        <MapViewController center={center} zoom={zoom} bounds={mapBounds} />

        {/* Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {/* Selected Route Polyline */}
        <RoutePolyline coordinates={polylineCoords} color={selectedRoute?.color || '#06b6d4'} />

        {/* Bus Stops */}
        {stops.map((stop, idx) => (
          <StopMarker
            key={stop._id || idx}
            stop={stop}
            sequence={selectedRoute ? idx + 1 : undefined}
            onSelectFrom={onSelectFromStop}
            onSelectTo={onSelectToStop}
          />
        ))}

        {/* Live Active Buses */}
        {buses.map((bus) => (
          <BusMarker key={bus._id} bus={bus} onTrack={onTrackBus} />
        ))}

        {/* Commuter Geolocation Pin */}
        <UserLocationMarker location={userLocation} />
      </MapContainer>
    </div>
  );
};

export default LeafletMap;

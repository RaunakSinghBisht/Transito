import { useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import useBusStore from '../../store/busStore';
import LeafletMap from '../../components/Map/LeafletMap';
import BusTelemetryHeader from './components/BusTelemetryHeader';
import StopTimelineDrawer from './components/StopTimelineDrawer';

export const BusTracker = () => {
  const { routeId } = useParams();
  const [searchParams] = useSearchParams();
  const busIdParam = searchParams.get('busId');

  const { routes, stops, liveBuses, initStore, setSelectedRoute } = useBusStore();

  useEffect(() => {
    initStore();
  }, [initStore]);

  const route = routes.find((r) => r._id === routeId) || routes[0];

  useEffect(() => {
    if (route) {
      setSelectedRoute(route);
    }
  }, [route, setSelectedRoute]);

  // Find tracking bus
  const activeBus = liveBuses[busIdParam] || Object.values(liveBuses).find((b) => b.routeId === routeId) || Object.values(liveBuses)[0];

  // Stops on this route
  const routeStops = route?.stopDetails || stops.filter((s) => route?.stops?.includes(s._id));

  // Current bus coords
  const busCoords = activeBus?.currentLocation?.coordinates;
  const mapCenter = busCoords ? [busCoords[1], busCoords[0]] : [30.3205, 78.0375];

  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - var(--nav-height))', overflow: 'hidden' }}>
      {/* Map View */}
      <LeafletMap
        center={mapCenter}
        zoom={14}
        buses={activeBus ? [activeBus] : []}
        stops={routeStops}
        selectedRoute={route}
      />

      {/* Top Floating Bus Status Banner */}
      <BusTelemetryHeader bus={activeBus} route={route} />

      {/* Floating Stop Progress Timeline Drawer */}
      <StopTimelineDrawer stops={routeStops} currentStopIndex={1} />
    </div>
  );
};

export default BusTracker;

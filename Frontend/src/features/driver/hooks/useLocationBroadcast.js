import { useState, useEffect, useRef, useCallback } from 'react';
import useGeolocation from '../../../hooks/useGeolocation';
import socketService from '../../../services/socket';

export const useLocationBroadcast = (initialBusNumber, initialRouteId) => {
  const [busNumber, setBusNumber] = useState(initialBusNumber || '');
  const [routeId, setRouteId] = useState(initialRouteId || '');
  const [occupancy, setOccupancy] = useState('Moderate');
  const [isTripActive, setIsTripActive] = useState(false);
  const [pingCount, setPingCount] = useState(0);

  const prevLocationRef = useRef(null);
  const { location, error, startWatching, stopWatching } = useGeolocation();

  // Emit location pings whenever GPS location updates
  useEffect(() => {
    if (isTripActive && location && location !== prevLocationRef.current) {
      prevLocationRef.current = location;
      socketService.emitLocation({
        busId: busNumber,
        lat: location.lat,
        lng: location.lng,
        speed: location.speed,
        routeId: routeId,
        occupancy: occupancy,
        timestamp: new Date().toISOString(),
      });

      const timer = setTimeout(() => {
        setPingCount((prev) => prev + 1);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isTripActive, location, busNumber, routeId, occupancy]);

  const toggleTrip = useCallback(() => {
    if (isTripActive) {
      // End Trip
      stopWatching();
      setIsTripActive(false);
      socketService.leaveRoute(routeId);
    } else {
      // Start Trip
      setIsTripActive(true);
      setPingCount(0);
      socketService.joinRoute(routeId);
      startWatching();
    }
  }, [isTripActive, routeId, startWatching, stopWatching]);

  return {
    busNumber,
    routeId,
    occupancy,
    isTripActive,
    pingCount,
    location,
    error,
    setBusNumber,
    setRouteId,
    setOccupancy,
    toggleTrip,
  };
};

export default useLocationBroadcast;

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useBusStore from '../../store/busStore';
import useRouteSearch from './hooks/useRouteSearch';
import LeafletMap from '../../components/Map/LeafletMap';
import SearchPanel from './components/SearchPanel';
import LineFilterList from './components/LineFilterList';
import TrafficInsightCard from './components/TrafficInsightCard';
import RouteResults from './RouteResults';

export const CommuterHome = () => {
  const {
    routes,
    stops,
    liveBuses,
    selectedRoute,
    activeFilterRouteId,
    userLocation,
    initStore,
    setSelectedRoute,
    setActiveFilterRouteId,
    setUserLocation,
  } = useBusStore();

  const {
    fromStopId,
    toStopId,
    setFromStopId,
    setToStopId,
    searchResults,
    hasSearched,
    handleSwapStops,
    executeSearch,
  } = useRouteSearch();

  const navigate = useNavigate();

  useEffect(() => {
    initStore();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          });
        },
        () => {
          // Default location is maintained
        }
      );
    }
  }, [initStore, setUserLocation]);

  // Set default from and to stops when stops load
  useEffect(() => {
    if (stops.length >= 2 && !fromStopId && !toStopId) {
      setFromStopId(stops[0]._id);
      setToStopId(stops[1]._id);
    }
  }, [stops, fromStopId, toStopId, setFromStopId, setToStopId]);

  // Filter Buses by Route
  const busList = Object.values(liveBuses);
  const displayedBuses = activeFilterRouteId === 'all'
    ? busList
    : busList.filter((b) => b.routeId === activeFilterRouteId);

  // Filter Stops if a route is selected
  const displayedStops = selectedRoute
    ? selectedRoute.stopDetails || stops.filter((s) => selectedRoute.stops?.includes(s._id))
    : stops;

  const handleSelectRouteLine = (route, routeId) => {
    setActiveFilterRouteId(routeId);
    setSelectedRoute(route);
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - var(--nav-height))', overflow: 'hidden' }}>
      {/* Fullscreen Map Layer */}
      <LeafletMap
        center={[30.3205, 78.0375]}
        zoom={13}
        buses={displayedBuses}
        stops={displayedStops}
        selectedRoute={selectedRoute}
        userLocation={userLocation}
        onSelectFromStop={(stop) => setFromStopId(stop._id)}
        onSelectToStop={(stop) => setToStopId(stop._id)}
        onTrackBus={(bus) => navigate(`/route/${bus.routeId}/track?busId=${bus._id}`)}
      />

      {/* Floating Commuter Control Panel */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          width: '390px',
          maxWidth: 'calc(100vw - 40px)',
          maxHeight: 'calc(100vh - var(--nav-height) - 40px)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          overflowY: 'auto',
          paddingRight: '4px',
        }}
      >
        {/* Journey Search Panel */}
        <SearchPanel
          stops={stops}
          activeBusCount={displayedBuses.length}
          fromStopId={fromStopId}
          toStopId={toStopId}
          onFromChange={setFromStopId}
          onToChange={setToStopId}
          onSwap={handleSwapStops}
          onSearch={executeSearch}
        />

        {/* Transit Line Filters */}
        <LineFilterList
          routes={routes}
          activeFilterRouteId={activeFilterRouteId}
          onSelectRoute={handleSelectRouteLine}
        />

        {/* AI Traffic Insights */}
        <TrafficInsightCard
          status="Normal Traffic Flow — Avg Speed 28 km/h"
          color="#10b981"
        />

        {/* Search Results Drawer */}
        {hasSearched && (
          <div className="animate-fade-in">
            <RouteResults
              results={searchResults}
              liveBuses={displayedBuses}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CommuterHome;

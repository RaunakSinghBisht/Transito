import { useEffect } from 'react';
import useAuthStore from '../../store/authStore';
import useBusStore from '../../store/busStore';
import useLocationBroadcast from './hooks/useLocationBroadcast';
import Card from '../../components/UI/Card';
import Badge from '../../components/UI/Badge';
import TripToggleControl from './components/TripToggleControl';
import TelemetryDisplay from './components/TelemetryDisplay';
import TripSettingsCard from './components/TripSettingsCard';

export const DriverHome = () => {
  const { user } = useAuthStore();
  const { routes, initStore } = useBusStore();

  useEffect(() => {
    initStore();
  }, [initStore]);

  const {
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
  } = useLocationBroadcast(user?.busNumber, user?.assignedRouteId || (routes[0]?._id));

  return (
    <div
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        background: 'radial-gradient(circle at 50% 10%, rgba(16, 185, 129, 0.12), transparent 60%), var(--bg-primary)',
        padding: '24px 16px',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: '100%', maxWidth: '480px' }} className="animate-fade-in">
        {/* Driver Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <Badge variant={isTripActive ? 'success' : 'neutral'} size="md" pulse={isTripActive}>
            {isTripActive ? 'BROADCASTING LIVE GPS' : 'STANDBY MODE'}
          </Badge>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '8px', marginBottom: '4px' }}>
            Driver Console (PWA)
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Low-bandwidth GPS broadcast console for transit operators
          </p>
        </div>

        {/* Status Broadcast Card */}
        <Card glass style={{ padding: '24px', marginBottom: '18px', textAlign: 'center' }}>
          {/* Big Start / End Button */}
          <TripToggleControl isTripActive={isTripActive} onToggle={toggleTrip} />

          {/* Telemetry Display */}
          <TelemetryDisplay
            pingCount={pingCount}
            speed={location?.speed || 0}
            accuracy={location?.accuracy}
            coordinates={location ? { lat: location.lat, lng: location.lng } : null}
            error={error}
            isTripActive={isTripActive}
          />
        </Card>

        {/* Bus & Route Assignment Settings */}
        <TripSettingsCard
          busNumber={busNumber}
          routeId={routeId}
          occupancy={occupancy}
          routes={routes}
          isTripActive={isTripActive}
          onBusNumberChange={setBusNumber}
          onRouteChange={setRouteId}
          onOccupancyChange={setOccupancy}
        />
      </div>
    </div>
  );
};

export default DriverHome;

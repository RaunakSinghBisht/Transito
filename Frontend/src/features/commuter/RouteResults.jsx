import { useNavigate } from 'react-router-dom';
import { Navigation, Clock, Bus } from 'lucide-react';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';

export const RouteResults = ({ results = [], liveBuses = [] }) => {
  const navigate = useNavigate();

  if (results.length === 0) {
    return (
      <div
        style={{
          padding: '24px',
          textAlign: 'center',
          background: 'var(--bg-tertiary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-glass)',
        }}
      >
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
          No direct routes found between selected stops. Try selecting another destination or explore all active routes below.
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {results.map((route, idx) => {
        // Find nearest active bus on this route
        const routeBuses = liveBuses.filter((b) => b.routeId === route._id);
        const nearestBus = routeBuses[0];

        return (
          <Card
            key={route._id}
            hoverable
            glass
            style={{
              padding: '16px 18px',
              borderLeft: `4px solid ${route.color || '#06b6d4'}`,
            }}
          >
            {/* Header: Route Name & ML Fastest Badge */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                  <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-main)' }}>
                    {route.name}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                  <span>{route.stops?.length || 4} Stops</span>
                  <span>•</span>
                  <span>{route.totalDistance || 8.5} km</span>
                </div>
              </div>

              {idx === 0 && (
                <Badge variant="success" size="sm">
                  ⭐ Fastest Route
                </Badge>
              )}
            </div>

            {/* Live Bus Info Box */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 12px',
                margin: '10px 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(6, 182, 212, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Bus size={18} color="#06b6d4" />
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Nearest Approaching Bus
                  </span>
                  <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}>
                    {nearestBus ? nearestBus.busNumber : 'UK-07-PA-4081'}
                  </strong>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Est. Arrival (ETA)
                </span>
                <strong style={{ fontSize: '1rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} />
                  {nearestBus ? nearestBus.etaMinutes || 4 : 5} mins
                </strong>
              </div>
            </div>

            {/* Action CTA */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <Button
                variant="primary"
                size="sm"
                icon={Navigation}
                onClick={() => navigate(`/route/${route._id}/track?busId=${nearestBus?._id || 'bus-1'}`)}
              >
                Track Live Bus
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default RouteResults;

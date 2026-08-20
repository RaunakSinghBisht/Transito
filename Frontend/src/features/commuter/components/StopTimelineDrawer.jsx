import { CheckCircle2, Circle } from 'lucide-react';
import Card from '../../../components/UI/Card';
import Badge from '../../../components/UI/Badge';

export const StopTimelineDrawer = ({ stops = [], currentStopIndex = 1 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        width: '340px',
        maxWidth: 'calc(100vw - 40px)',
        zIndex: 10,
      }}
      className="animate-fade-in"
    >
      <Card glass style={{ padding: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Route Progress & Stops
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {stops.length} Stops Total
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
          {stops.map((stop, idx) => {
            const isCurrent = idx === currentStopIndex;
            const isPassed = idx < currentStopIndex;

            return (
              <div
                key={stop._id || idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  background: isCurrent ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  border: isCurrent ? '1px solid #06b6d4' : '1px solid transparent',
                }}
              >
                {isPassed ? (
                  <CheckCircle2 size={16} color="#10b981" />
                ) : isCurrent ? (
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#06b6d4', boxShadow: '0 0 8px #06b6d4' }} />
                ) : (
                  <Circle size={16} color="var(--text-dim)" />
                )}

                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.85rem',
                      fontWeight: isCurrent ? 700 : 500,
                      color: isPassed ? 'var(--text-dim)' : isCurrent ? '#06b6d4' : 'var(--text-main)',
                      textDecoration: isPassed ? 'line-through' : 'none',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {stop.name}
                  </span>
                </div>

                {isCurrent && (
                  <Badge variant="primary" size="sm">
                    Approaching
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default StopTimelineDrawer;

import { Activity } from 'lucide-react';
import Card from '../../../components/UI/Card';
import Badge from '../../../components/UI/Badge';

export const TrafficAnalyticsTable = ({ peakHours = [] }) => {
  return (
    <Card glass style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <Activity size={20} color="#f59e0b" />
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Traffic & Rush Hours (ML)</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>24-Hour Corridor Analysis</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, overflowY: 'auto' }}>
        {peakHours.map((slot, i) => {
          const isHeavy = slot.traffic === 'Heavy';
          return (
            <div
              key={i}
              style={{
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                background: isHeavy ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                border: isHeavy ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}>{slot.hour}</strong>
                <Badge variant={isHeavy ? 'danger' : 'success'} size="sm">
                  {slot.traffic}
                </Badge>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <span>Avg Speed: {slot.speedKmh} km/h</span>
                <span>Delay: ~{slot.delayMin} mins</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default TrafficAnalyticsTable;

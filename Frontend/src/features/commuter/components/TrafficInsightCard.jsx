import { Activity } from 'lucide-react';
import Card from '../../../components/UI/Card';

export const TrafficInsightCard = ({
  status = 'Normal Traffic Flow — Avg Speed 28 km/h',
  color = '#10b981',
}) => {
  return (
    <Card
      glass
      style={{
        padding: '12px 16px',
        borderLeft: `4px solid ${color}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Activity size={16} color={color} />
        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-main)' }}>
          City Traffic AI Insight
        </span>
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
        {status}
      </p>
    </Card>
  );
};

export default TrafficInsightCard;

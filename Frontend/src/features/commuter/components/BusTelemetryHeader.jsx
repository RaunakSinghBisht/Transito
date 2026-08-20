import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Gauge, Users } from 'lucide-react';
import Card from '../../../components/UI/Card';
import Button from '../../../components/UI/Button';
import Badge from '../../../components/UI/Badge';

export const BusTelemetryHeader = ({ bus, route }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '16px',
        left: '20px',
        right: '20px',
        maxWidth: '1000px',
        margin: '0 auto',
        zIndex: 10,
      }}
      className="animate-fade-in"
    >
      <Card
        glass
        style={{
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        {/* Back & Route Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link to="/">
            <Button variant="secondary" size="sm" icon={ArrowLeft}>
              Map
            </Button>
          </Link>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#06b6d4' }}>
                {bus?.busNumber || 'UK-07-PA-4081'}
              </span>
              <Badge variant="success" size="sm" pulse>
                LIVE TRACKING
              </Badge>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {route?.name || 'Public Transit Line'}
            </span>
          </div>
        </div>

        {/* Real-time stats */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(6, 182, 212, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Clock size={18} color="#06b6d4" />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)' }}>Next Stop ETA</span>
              <strong style={{ fontSize: '1rem', color: '#10b981' }}>~{bus?.etaMinutes || 4} mins</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(59, 130, 246, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Gauge size={18} color="#3b82f6" />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)' }}>Current Speed</span>
              <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{bus?.speed || 28} km/h</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(245, 158, 11, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Users size={18} color="#f59e0b" />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)' }}>Crowd Level</span>
              <strong style={{ fontSize: '0.88rem', color: '#f59e0b' }}>{bus?.occupancy || 'Moderate'}</strong>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BusTelemetryHeader;

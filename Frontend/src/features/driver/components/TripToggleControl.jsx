import { Power } from 'lucide-react';

export const TripToggleControl = ({ isTripActive, onToggle }) => {
  return (
    <div style={{ margin: '10px 0 24px 0' }}>
      <button
        type="button"
        onClick={onToggle}
        style={{
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: isTripActive
            ? 'linear-gradient(135deg, #ef4444, #b91c1c)'
            : 'linear-gradient(135deg, #10b981, #059669)',
          border: '4px solid rgba(255, 255, 255, 0.2)',
          color: '#ffffff',
          cursor: 'pointer',
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          boxShadow: isTripActive
            ? '0 0 35px rgba(239, 68, 68, 0.6)'
            : '0 0 35px rgba(16, 185, 129, 0.6)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <Power size={42} />
        <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
          {isTripActive ? 'END TRIP' : 'START TRIP'}
        </span>
        <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>
          {isTripActive ? 'Stop Broadcast' : 'Begin GPS Ping'}
        </span>
      </button>
    </div>
  );
};

export default TripToggleControl;

import Card from '../../../components/UI/Card';

export const TripSettingsCard = ({
  busNumber,
  routeId,
  occupancy,
  routes = [],
  isTripActive,
  onBusNumberChange,
  onRouteChange,
  onOccupancyChange,
}) => {
  return (
    <Card glass style={{ padding: '20px', marginBottom: '16px' }}>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '14px', color: 'var(--text-main)' }}>
        Trip & Vehicle Parameters
      </h3>

      <div style={{ marginBottom: '14px' }}>
        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
          Assigned Bus Number
        </label>
        <input
          type="text"
          value={busNumber}
          placeholder="e.g. UK-07-PA-4081"
          disabled={isTripActive}
          onChange={(e) => onBusNumberChange(e.target.value)}
          style={{
            width: '100%',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-main)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 12px',
            fontSize: '0.9rem',
            outline: 'none',
          }}
        />
      </div>

      <div style={{ marginBottom: '14px' }}>
        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
          Transit Route
        </label>
        <select
          value={routeId}
          disabled={isTripActive}
          onChange={(e) => onRouteChange(e.target.value)}
          style={{
            width: '100%',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-main)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 12px',
            fontSize: '0.9rem',
            outline: 'none',
          }}
        >
          <option value="">Select Route</option>
          {routes.map((r) => (
            <option key={r._id} value={r._id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {/* Crowd Occupancy Quick Reporter */}
      <div>
        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
          Current Passenger Load (Crowd Report)
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
          {['Low (30%)', 'Moderate (65%)', 'High (90%)'].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => onOccupancyChange(lvl)}
              style={{
                padding: '8px 4px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: occupancy === lvl ? 'rgba(6, 182, 212, 0.2)' : 'var(--bg-tertiary)',
                border: occupancy === lvl ? '1px solid #06b6d4' : '1px solid var(--border-subtle)',
                color: occupancy === lvl ? '#06b6d4' : 'var(--text-muted)',
              }}
            >
              {lvl.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default TripSettingsCard;

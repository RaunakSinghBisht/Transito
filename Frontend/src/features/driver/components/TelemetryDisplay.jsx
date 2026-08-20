export const TelemetryDisplay = ({ pingCount = 0, speed = 0, accuracy, coordinates, error, isTripActive }) => {
  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          background: 'var(--bg-tertiary)',
          padding: '12px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-glass)',
        }}
      >
        <div>
          <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-dim)' }}>GPS Pings Sent</span>
          <strong style={{ fontSize: '1.05rem', color: isTripActive ? '#10b981' : 'var(--text-muted)' }}>
            {pingCount}
          </strong>
        </div>
        <div>
          <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-dim)' }}>Speed</span>
          <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>
            {speed} km/h
          </strong>
        </div>
        <div>
          <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-dim)' }}>Accuracy</span>
          <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>
            {accuracy !== undefined ? `~${accuracy}m` : '—'}
          </strong>
        </div>
      </div>

      {coordinates && (
        <div style={{ marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
          Lat: {coordinates.lat.toFixed(5)} | Lng: {coordinates.lng.toFixed(5)}
        </div>
      )}

      {error && (
        <div style={{ marginTop: '12px', color: '#f87171', fontSize: '0.8rem' }}>
          GPS Warning: {error}
        </div>
      )}
    </div>
  );
};

export default TelemetryDisplay;

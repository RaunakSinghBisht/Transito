import Card from '../../../components/UI/Card';

export const LineFilterList = ({
  routes = [],
  activeFilterRouteId = 'all',
  onSelectRoute,
}) => {
  return (
    <Card glass style={{ padding: '12px 16px' }}>
      <span style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', marginBottom: '8px', fontWeight: 700 }}>
        Filter by Transit Line
      </span>
      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
        <button
          type="button"
          onClick={() => onSelectRoute(null, 'all')}
          style={{
            background: activeFilterRouteId === 'all' ? '#06b6d4' : 'var(--bg-tertiary)',
            color: activeFilterRouteId === 'all' ? '#ffffff' : 'var(--text-muted)',
            border: '1px solid var(--border-subtle)',
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.76rem',
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            transition: 'all 0.2s ease',
          }}
        >
          All Lines
        </button>

        {routes.map((r) => (
          <button
            key={r._id}
            type="button"
            onClick={() => onSelectRoute(r, r._id)}
            style={{
              background: activeFilterRouteId === r._id ? (r.color || '#06b6d4') : 'var(--bg-tertiary)',
              color: activeFilterRouteId === r._id ? '#ffffff' : 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.76rem',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}
          >
            {r.name.split('—')[0].trim()}
          </button>
        ))}
      </div>
    </Card>
  );
};

export default LineFilterList;

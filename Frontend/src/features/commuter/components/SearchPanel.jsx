import { Search, ArrowUpDown } from 'lucide-react';
import Card from '../../../components/UI/Card';
import Button from '../../../components/UI/Button';
import Badge from '../../../components/UI/Badge';

export const SearchPanel = ({
  stops = [],
  activeBusCount = 0,
  fromStopId,
  toStopId,
  onFromChange,
  onToChange,
  onSwap,
  onSearch,
}) => {
  return (
    <Card glass style={{ padding: '20px', boxShadow: 'var(--shadow-lg)' }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Search size={16} color="#ffffff" />
          </div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Plan Journey</h2>
        </div>

        <Badge variant="primary" size="sm" pulse>
          {activeBusCount} Active Buses
        </Badge>
      </div>

      {/* Search Form */}
      <form onSubmit={onSearch}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative' }}>
          {/* Departure Stop */}
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>
              From (Departure Stop)
            </label>
            <select
              value={fromStopId}
              onChange={(e) => onFromChange(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-main)',
                border: '1px solid var(--border-glass)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 12px',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            >
              {stops.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '-4px 0' }}>
            <button
              type="button"
              onClick={onSwap}
              title="Swap Departure and Destination"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-glass)',
                color: '#06b6d4',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <ArrowUpDown size={16} />
            </button>
          </div>

          {/* Destination Stop */}
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>
              To (Destination Stop)
            </label>
            <select
              value={toStopId}
              onChange={(e) => onToChange(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-main)',
                border: '1px solid var(--border-glass)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 12px',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            >
              {stops.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            fullWidth
            icon={Search}
            style={{ marginTop: '8px' }}
          >
            Find Best Routes & ETAs
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default SearchPanel;

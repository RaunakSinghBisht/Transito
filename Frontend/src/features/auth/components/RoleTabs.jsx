import { User, Radio } from 'lucide-react';

export const RoleTabs = ({ activeRole = 'commuter', onSelectRole }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8px',
        background: 'var(--bg-tertiary)',
        padding: '6px',
        borderRadius: 'var(--radius-lg)',
        marginBottom: '20px',
        border: '1px solid var(--border-glass)',
      }}
    >
      <button
        type="button"
        onClick={() => onSelectRole('commuter')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '10px',
          borderRadius: 'var(--radius-md)',
          background: activeRole === 'commuter' ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'transparent',
          color: activeRole === 'commuter' ? '#ffffff' : 'var(--text-muted)',
          border: 'none',
          fontWeight: 600,
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <User size={18} />
        <span>Commuter</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectRole('driver')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '10px',
          borderRadius: 'var(--radius-md)',
          background: activeRole === 'driver' ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent',
          color: activeRole === 'driver' ? '#ffffff' : 'var(--text-muted)',
          border: 'none',
          fontWeight: 600,
          fontSize: '0.9rem',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <Radio size={18} />
        <span>Bus Driver</span>
      </button>
    </div>
  );
};

export default RoleTabs;

export const Input = ({
  label,
  error,
  icon: Icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  required = false,
  ...props
}) => {
  return (
    <div className={`transito-input-group ${className}`} style={{ width: '100%', marginBottom: '16px' }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 500,
            color: 'var(--text-muted)',
            marginBottom: '6px',
            fontFamily: 'var(--font-heading)',
          }}
        >
          {label} {required && <span style={{ color: 'var(--color-danger)' }}>*</span>}
        </label>
      )}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {Icon && (
          <div
            style={{
              position: 'absolute',
              left: '14px',
              color: 'var(--text-dim)',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <Icon size={18} />
          </div>
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          style={{
            width: '100%',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-main)',
            border: error ? '1px solid var(--color-danger)' : '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: Icon ? '12px 14px 12px 42px' : '12px 14px',
            fontSize: '0.95rem',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--color-primary)';
            e.target.style.boxShadow = '0 0 0 3px var(--color-primary-glow)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error ? 'var(--color-danger)' : 'var(--border-subtle)';
            e.target.style.boxShadow = 'none';
          }}
          {...props}
        />
      </div>

      {error && (
        <span
          style={{
            display: 'block',
            fontSize: '0.8rem',
            color: 'var(--color-danger)',
            marginTop: '4px',
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;

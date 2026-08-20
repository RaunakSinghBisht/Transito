export const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  pulse = false,
  className = '',
  style = {},
}) => {
  const colorMap = {
    primary: { bg: 'rgba(6, 182, 212, 0.15)', text: '#06b6d4', border: 'rgba(6, 182, 212, 0.3)' },
    success: { bg: 'rgba(16, 185, 129, 0.15)', text: '#10b981', border: 'rgba(16, 185, 129, 0.3)' },
    warning: { bg: 'rgba(245, 158, 11, 0.15)', text: '#f59e0b', border: 'rgba(245, 158, 11, 0.3)' },
    danger: { bg: 'rgba(239, 68, 68, 0.15)', text: '#ef4444', border: 'rgba(239, 68, 68, 0.3)' },
    purple: { bg: 'rgba(139, 92, 246, 0.15)', text: '#a78bfa', border: 'rgba(139, 92, 246, 0.3)' },
    neutral: { bg: 'rgba(148, 163, 184, 0.15)', text: '#94a3b8', border: 'rgba(148, 163, 184, 0.3)' },
  };

  const scheme = colorMap[variant] || colorMap.primary;

  const sizeStyles = {
    sm: { padding: '2px 8px', fontSize: '0.72rem' },
    md: { padding: '4px 10px', fontSize: '0.82rem' },
    lg: { padding: '6px 14px', fontSize: '0.92rem' },
  };

  return (
    <span
      className={`transito-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontWeight: 600,
        borderRadius: 'var(--radius-full)',
        background: scheme.bg,
        color: scheme.text,
        border: `1px solid ${scheme.border}`,
        fontFamily: 'var(--font-heading)',
        letterSpacing: '0.02em',
        ...sizeStyles[size],
        ...style,
      }}
    >
      {pulse && (
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: scheme.text,
            boxShadow: `0 0 8px ${scheme.text}`,
            animation: 'pulse 1.5s infinite',
          }}
        />
      )}
      {children}
    </span>
  );
};

export default Badge;

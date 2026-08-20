export const Card = ({
  children,
  className = '',
  glass = true,
  hoverable = false,
  style = {},
  onClick,
  ...props
}) => {
  const cardStyle = {
    background: glass ? 'var(--bg-glass-strong)' : 'var(--bg-secondary)',
    backdropFilter: glass ? 'blur(16px)' : 'none',
    border: '1px solid var(--border-glass)',
    borderRadius: 'var(--radius-lg)',
    padding: '20px',
    boxShadow: 'var(--shadow-md)',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: onClick ? 'pointer' : 'default',
    ...style,
  };

  return (
    <div
      className={`transito-card ${hoverable ? 'transito-card-hover' : ''} ${className}`}
      style={cardStyle}
      onClick={onClick}
      {...props}
    >
      <style>{`
        .transito-card-hover:hover {
          transform: translateY(-3px);
          border-color: var(--border-focus);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6), 0 0 15px var(--color-primary-glow);
        }
      `}</style>
      {children}
    </div>
  );
};

export default Card;

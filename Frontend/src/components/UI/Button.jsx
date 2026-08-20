export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  icon: Icon,
  className = '',
  disabled,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseStyles = `
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-weight: 600;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid transparent;
    text-align: center;
    user-select: none;
    outline: none;
    font-family: var(--font-heading);
  `;

  const sizeStyles = {
    sm: 'padding: 6px 12px; font-size: 0.85rem;',
    md: 'padding: 10px 18px; font-size: 0.95rem;',
    lg: 'padding: 14px 24px; font-size: 1.1rem; border-radius: var(--radius-lg);',
  };

  const variantStyles = {
    primary: 'background: linear-gradient(135deg, #06b6d4, #3b82f6); color: #ffffff; box-shadow: 0 4px 14px var(--color-primary-glow);',
    secondary: 'background: var(--bg-tertiary); color: var(--text-main); border: 1px solid var(--border-glass);',
    outline: 'background: transparent; color: var(--color-primary); border: 1.5px solid var(--color-primary);',
    success: 'background: linear-gradient(135deg, #10b981, #059669); color: #ffffff; box-shadow: 0 4px 14px var(--color-success-glow);',
    danger: 'background: linear-gradient(135deg, #ef4444, #dc2626); color: #ffffff; box-shadow: 0 4px 14px var(--color-danger-glow);',
    glass: 'background: var(--bg-glass); backdrop-filter: blur(12px); color: var(--text-main); border: 1px solid var(--border-glass);',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      style={{
        width: fullWidth ? '100%' : 'auto',
        opacity: disabled || loading ? 0.6 : 1,
        pointerEvents: disabled || loading ? 'none' : 'auto',
      }}
      className={`transito-btn transito-btn-${variant} transito-btn-${size} ${className}`}
      {...props}
    >
      <style>{`
        .transito-btn {
          ${baseStyles}
        }
        .transito-btn-sm { ${sizeStyles.sm} }
        .transito-btn-md { ${sizeStyles.md} }
        .transito-btn-lg { ${sizeStyles.lg} }
        .transito-btn-primary { ${variantStyles.primary} }
        .transito-btn-secondary { ${variantStyles.secondary} }
        .transito-btn-outline { ${variantStyles.outline} }
        .transito-btn-success { ${variantStyles.success} }
        .transito-btn-danger { ${variantStyles.danger} }
        .transito-btn-glass { ${variantStyles.glass} }
        .transito-btn:hover:not(:disabled) {
          transform: translateY(-1.5px);
          filter: brightness(1.1);
        }
        .transito-btn:active:not(:disabled) {
          transform: translateY(0);
        }
      `}</style>
      {loading ? (
        <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      ) : (
        <>
          {Icon && <Icon size={size === 'sm' ? 15 : size === 'lg' ? 22 : 18} />}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;

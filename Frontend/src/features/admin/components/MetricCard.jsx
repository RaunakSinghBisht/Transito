import Card from '../../../components/UI/Card';

export const MetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = '#06b6d4',
  iconBg = 'rgba(6, 182, 212, 0.15)',
  footerText,
  footerColor = 'var(--text-muted)',
}) => {
  return (
    <Card glass hoverable style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600 }}>{title}</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: iconColor, marginTop: '4px' }}>
            {value}
            {subtitle && <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}> {subtitle}</span>}
          </div>
        </div>
        {Icon && (
          <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon size={24} color={iconColor} />
          </div>
        )}
      </div>
      {footerText && (
        <div style={{ marginTop: '12px', fontSize: '0.78rem', color: footerColor }}>
          {footerText}
        </div>
      )}
    </Card>
  );
};

export default MetricCard;

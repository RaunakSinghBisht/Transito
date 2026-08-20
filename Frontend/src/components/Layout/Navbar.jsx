import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Bus, Radio, Shield, LogOut, Navigation } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import Button from '../UI/Button';
import Badge from '../UI/Badge';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header
      style={{
        height: 'var(--nav-height)',
        background: 'var(--bg-glass-strong)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-glass)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
      }}
    >
      {/* Brand Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px var(--color-primary-glow)',
          }}
        >
          <Bus color="#ffffff" size={22} />
        </div>
        <div>
          <span
            style={{
              fontSize: '1.35rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.03em',
              background: 'linear-gradient(to right, #ffffff, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            TRANSITO
          </span>
          <span
            style={{
              display: 'block',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginTop: '-2px',
            }}
          >
            Live Bus Network
          </span>
        </div>
      </Link>

      {/* Navigation Links */}
      {isAuthenticated && (
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 600,
              color: isActive('/') ? '#06b6d4' : 'var(--text-muted)',
              background: isActive('/') ? 'rgba(6, 182, 212, 0.12)' : 'transparent',
              transition: 'all 0.2s ease',
            }}
          >
            <Navigation size={16} />
            <span>Live Map</span>
          </Link>

          {(user?.role === 'driver' || user?.role === 'admin') && (
            <Link
              to="/driver"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: isActive('/driver') ? '#10b981' : 'var(--text-muted)',
                background: isActive('/driver') ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                transition: 'all 0.2s ease',
              }}
            >
              <Radio size={16} />
              <span>Driver PWA</span>
            </Link>
          )}

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: isActive('/admin') || isActive('/admin/routes') ? '#8b5cf6' : 'var(--text-muted)',
                background: isActive('/admin') || isActive('/admin/routes') ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                transition: 'all 0.2s ease',
              }}
            >
              <Shield size={16} />
              <span>Admin Fleet</span>
            </Link>
          )}
        </nav>
      )}

      {/* Right User & Status Area */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {isAuthenticated ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Badge
                variant={user?.role === 'admin' ? 'purple' : user?.role === 'driver' ? 'success' : 'primary'}
                size="sm"
                pulse
              >
                {user?.role?.toUpperCase()}
              </Badge>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {user?.name || user?.email?.split('@')[0]}
              </span>
            </div>

            <Button variant="secondary" size="sm" icon={LogOut} onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/login">
              <Button variant="secondary" size="sm">
                Log In
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm">
                Sign Up
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

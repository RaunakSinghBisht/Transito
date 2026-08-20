import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Mail, Lock, Bus, ArrowRight, User, Radio, Shield } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';

const DEMO_CREDENTIALS = [
  {
    role: 'Commuter',
    email: 'commuter@transito.in',
    password: 'password123',
    icon: User,
    color: '#06b6d4',
  },
  {
    role: 'Driver',
    email: 'driver@transito.in',
    password: 'password123',
    icon: Radio,
    color: '#10b981',
  },
  {
    role: 'Admin',
    email: 'admin@transito.in',
    password: 'password123',
    icon: Shield,
    color: '#8b5cf6',
  },
];

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [filledRole, setFilledRole] = useState(null);
  const { login, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleFillCredentials = (item) => {
    setEmail(item.email);
    setPassword(item.password);
    setFilledRole(item.role);
    clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const res = await login({ email, password });
    if (res.success) {
      if (res.user?.role === 'driver') {
        navigate('/driver');
      } else if (res.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from === '/login' ? '/' : from);
      }
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: 'radial-gradient(circle at 50% 20%, rgba(6, 182, 212, 0.12), transparent 70%), var(--bg-primary)',
      }}
    >
      <div style={{ width: '100%', maxWidth: '440px' }} className="animate-fade-in">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 25px var(--color-primary-glow)',
              marginBottom: '16px',
            }}
          >
            <Bus color="#ffffff" size={30} />
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '6px' }}>
            Welcome to Transito
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Live bus tracking and smart transit network
          </p>
        </div>

        {/* Dummy Credentials Quick Fill Box */}
        <div
          style={{
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-lg)',
            padding: '14px',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-dim)', fontWeight: 700 }}>
              Sample Sign-In Credentials (Click to Fill)
            </span>
            <Badge variant="primary" size="sm">
              Tap to Autofill
            </Badge>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {DEMO_CREDENTIALS.map((item) => {
              const Icon = item.icon;
              const isSelected = filledRole === item.role;

              return (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleFillCredentials(item)}
                  style={{
                    background: isSelected ? 'rgba(6, 182, 212, 0.18)' : 'var(--bg-card)',
                    border: isSelected ? `1.5px solid ${item.color}` : '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '8px 6px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Icon size={16} color={item.color} />
                  <strong style={{ fontSize: '0.78rem', color: 'var(--text-main)' }}>{item.role}</strong>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'monospace' }}>
                    {isSelected ? '✓ Loaded' : 'Click to fill'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Login Form Card */}
        <Card glass style={{ padding: '28px' }}>
          {error && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#f87171',
                fontSize: '0.85rem',
                marginBottom: '18px',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="e.g. commuter@transito.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              icon={Lock}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              icon={ArrowRight}
              style={{ marginTop: '8px' }}
            >
              Sign In to Transito
            </Button>
          </form>

          <div
            style={{
              marginTop: '20px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-subtle)',
              textAlign: 'center',
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
            }}
          >
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#06b6d4', fontWeight: 600 }}>
              Register Here
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;

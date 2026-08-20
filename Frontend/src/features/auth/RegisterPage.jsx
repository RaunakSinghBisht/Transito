import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Bus, ArrowRight } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import RoleTabs from './components/RoleTabs';

export const RegisterPage = () => {
  const [role, setRole] = useState('commuter'); // 'commuter' | 'driver'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busNumber, setBusNumber] = useState('');
  const [routeId, setRouteId] = useState('route-101');

  const { register, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const payload = {
      name,
      email,
      password,
      role,
      ...(role === 'driver' && { busNumber, routeId }),
    };

    const res = await register(payload);
    if (res.success) {
      if (role === 'driver') {
        navigate('/driver');
      } else {
        navigate('/');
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
        background: 'radial-gradient(circle at 50% 20%, rgba(16, 185, 129, 0.1), transparent 70%), var(--bg-primary)',
      }}
    >
      <div style={{ width: '100%', maxWidth: '480px' }} className="animate-fade-in">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '6px' }}>
            Create Transito Account
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Join the smart transit network for real-time tracking & route alerts
          </p>
        </div>

        {/* Role Selector Tabs */}
        <RoleTabs activeRole={role} onSelectRole={setRole} />

        {/* Registration Form Card */}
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
              label="Full Name"
              icon={User}
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="name@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              icon={Lock}
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {role === 'driver' && (
              <>
                <Input
                  label="Bus Registration Number"
                  icon={Bus}
                  placeholder="e.g. UK-07-PA-4081"
                  value={busNumber}
                  onChange={(e) => setBusNumber(e.target.value)}
                  required
                />

                <div style={{ marginBottom: '16px' }}>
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
                    Primary Assigned Route
                  </label>
                  <select
                    value={routeId}
                    onChange={(e) => setRouteId(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'var(--bg-tertiary)',
                      color: 'var(--text-main)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '10px 12px',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }}
                  >
                    <option value="route-101">Route 12 — Central Terminal ↔ Railway Junction</option>
                    <option value="route-102">Route 7A — Central Terminal ↔ University Campus</option>
                    <option value="route-103">Route 24 — Clock Tower ↔ Tech Park Metro</option>
                  </select>
                </div>
              </>
            )}

            <Button
              type="submit"
              variant={role === 'driver' ? 'success' : 'primary'}
              size="lg"
              fullWidth
              loading={loading}
              icon={ArrowRight}
              style={{ marginTop: '8px' }}
            >
              {role === 'driver' ? 'Register as Driver' : 'Create Commuter Account'}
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
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#06b6d4', fontWeight: 600 }}>
              Sign In Here
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;

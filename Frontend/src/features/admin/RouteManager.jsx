import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowLeft, MapPin } from 'lucide-react';
import useBusStore from '../../store/busStore';
import { adminAPI } from '../../services/api';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';

export const RouteManager = () => {
  const { routes, stops, initStore, addRoute } = useBusStore();

  // Route Form State
  const [routeName, setRouteName] = useState('');
  const [selectedStops, setSelectedStops] = useState([]);
  const [totalDistance, setTotalDistance] = useState('');
  const [avgDuration, setAvgDuration] = useState('');
  const [routeSuccess, setRouteSuccess] = useState(false);

  useEffect(() => {
    initStore();
  }, [initStore]);

  const handleToggleStopSelection = (stopId) => {
    if (selectedStops.includes(stopId)) {
      setSelectedStops(selectedStops.filter((id) => id !== stopId));
    } else {
      setSelectedStops([...selectedStops, stopId]);
    }
  };

  const handleCreateRoute = async (e) => {
    e.preventDefault();
    if (!routeName || selectedStops.length < 2) {
      alert('Please enter a route name and pick at least 2 stops.');
      return;
    }

    const payload = {
      name: routeName,
      stops: selectedStops,
      totalDistance: parseFloat(totalDistance) || 8.5,
      avgDuration: parseInt(avgDuration, 10) || 25,
    };

    const created = await adminAPI.createRoute(payload);
    addRoute(created);
    setRouteName('');
    setSelectedStops([]);
    setTotalDistance('');
    setAvgDuration('');
    setRouteSuccess(true);
    setTimeout(() => setRouteSuccess(false), 3000);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - var(--nav-height))', padding: '24px', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1080px', margin: '0 auto' }} className="animate-fade-in">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/admin">
              <Button variant="secondary" size="sm" icon={ArrowLeft}>
                Back to Dashboard
              </Button>
            </Link>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Transit Route Manager</h1>
          </div>

          <Link to="/admin/stops">
            <Button variant="secondary" size="sm" icon={MapPin}>
              Manage Bus Stops
            </Button>
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
          {/* List of Existing Routes */}
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>
              Active Transit Corridors ({routes.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {routes.map((r) => (
                <Card key={r._id} glass style={{ padding: '16px', borderLeft: `4px solid ${r.color || '#06b6d4'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <strong style={{ fontSize: '0.98rem', color: 'var(--text-main)' }}>{r.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Distance: {r.totalDistance || 8.5} km • Avg Time: {r.avgDuration || 25} mins
                      </div>
                    </div>
                    <Badge variant="primary" size="sm">
                      {r.stops?.length || 4} Stops
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Create Route Form */}
          <Card glass style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Plus size={18} color="#06b6d4" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Create New Transit Route</h3>
            </div>

            {routeSuccess && (
              <div style={{ padding: '10px', background: 'rgba(16,185,129,0.15)', border: '1px solid #10b981', color: '#10b981', borderRadius: 'var(--radius-md)', marginBottom: '14px', fontSize: '0.85rem' }}>
                ✓ Route created and published successfully!
              </div>
            )}

            <form onSubmit={handleCreateRoute}>
              <Input
                label="Route Title & Identifier"
                placeholder="e.g. Route 31 — Subhash Chowk ↔ IT Hub"
                value={routeName}
                onChange={(e) => setRouteName(e.target.value)}
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                <Input
                  label="Distance (km)"
                  type="number"
                  step="0.1"
                  placeholder="e.g. 10.5"
                  value={totalDistance}
                  onChange={(e) => setTotalDistance(e.target.value)}
                />
                <Input
                  label="Avg Duration (min)"
                  type="number"
                  placeholder="e.g. 30"
                  value={avgDuration}
                  onChange={(e) => setAvgDuration(e.target.value)}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
                  Select Ordered Stops on Route
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '160px', overflowY: 'auto', background: 'var(--bg-tertiary)', padding: '8px', borderRadius: 'var(--radius-md)' }}>
                  {stops.map((s) => {
                    const isChecked = selectedStops.includes(s._id);
                    return (
                      <label
                        key={s._id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '6px 8px',
                          borderRadius: 'var(--radius-sm)',
                          background: isChecked ? 'rgba(6,182,212,0.15)' : 'transparent',
                          cursor: 'pointer',
                          fontSize: '0.82rem',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleStopSelection(s._id)}
                          style={{ accentColor: '#06b6d4' }}
                        />
                        <span>{s.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <Button type="submit" variant="primary" size="md" fullWidth icon={Plus}>
                Save & Publish Route
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RouteManager;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowLeft, MapPin } from 'lucide-react';
import useBusStore from '../../store/busStore';
import { adminAPI } from '../../services/api';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';

export const StopManager = () => {
  const { stops, initStore, addStop } = useBusStore();
  const [stopName, setStopName] = useState('');
  const [stopLat, setStopLat] = useState('30.3250');
  const [stopLng, setStopLng] = useState('78.0450');
  const [stopSuccess, setStopSuccess] = useState(false);

  useEffect(() => {
    initStore();
  }, [initStore]);

  const handleCreateStop = async (e) => {
    e.preventDefault();
    if (!stopName || !stopLat || !stopLng) {
      alert('Please fill out all stop fields.');
      return;
    }

    const payload = {
      name: stopName,
      lat: stopLat,
      lng: stopLng,
    };

    const created = await adminAPI.createStop(payload);
    addStop(created);
    setStopName('');
    setStopSuccess(true);
    setTimeout(() => setStopSuccess(false), 3000);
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
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Bus Stop Manager</h1>
          </div>

          <Link to="/admin/routes">
            <Button variant="secondary" size="sm">
              Manage Routes
            </Button>
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
          {/* List of Existing Stops */}
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>City Bus Stops ({stops.length})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
              {stops.map((s) => (
                <Card key={s._id} glass style={{ padding: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <MapPin size={16} color="#10b981" />
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{s.name}</strong>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'monospace' }}>
                    [{s.location?.coordinates?.[1]?.toFixed(4)}, {s.location?.coordinates?.[0]?.toFixed(4)}]
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Create Stop Form */}
          <Card glass style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <MapPin size={18} color="#10b981" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Add New Bus Stop Location</h3>
            </div>

            {stopSuccess && (
              <div style={{ padding: '10px', background: 'rgba(16,185,129,0.15)', border: '1px solid #10b981', color: '#10b981', borderRadius: 'var(--radius-md)', marginBottom: '14px', fontSize: '0.85rem' }}>
                ✓ Bus stop added successfully!
              </div>
            )}

            <form onSubmit={handleCreateStop}>
              <Input
                label="Bus Stop Name"
                placeholder="e.g. Nehru Market Bus Shelter"
                value={stopName}
                onChange={(e) => setStopName(e.target.value)}
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                <Input
                  label="Latitude"
                  type="number"
                  step="0.0001"
                  placeholder="30.3250"
                  value={stopLat}
                  onChange={(e) => setStopLat(e.target.value)}
                  required
                />
                <Input
                  label="Longitude"
                  type="number"
                  step="0.0001"
                  placeholder="78.0450"
                  value={stopLng}
                  onChange={(e) => setStopLng(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" variant="success" size="md" fullWidth icon={Plus}>
                Save Bus Stop
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StopManager;

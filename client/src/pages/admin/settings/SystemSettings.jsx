import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Lock, Bell, Globe, Database, Moon, Sun, Shield } from 'lucide-react';

const SystemSettings = () => {
    const navigate = useNavigate();
    const [theme, setTheme] = useState('light');
    const [notifications, setNotifications] = useState(true);
    const [maintenanceMode, setMaintenanceMode] = useState(false);

    const handleSave = () => {
        alert('System settings savzed successfully! ⚙️');
        // Logic to persist settings (e.g., API call or Context update)
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate('/admin/dashboard')} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>System Settings</h1>

            <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px' }}>

                {/* General Settings */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Globe size={20} /> General Settings
                    </h2>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Hospital Name</label>
                            <input type="text" className="input-field" defaultValue="City General Hospital" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Contact Email</label>
                            <input type="email" className="input-field" defaultValue="admin@hospital.com" />
                        </div>
                    </div>
                </div>

                {/* Appearance & Notifications */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sun size={20} /> Appearance & Notifications
                    </h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                        <div>
                            <h4 style={{ fontWeight: '600' }}>Dark Mode</h4>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Switch between light and dark themes</p>
                        </div>
                        <button
                            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                            style={{ padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid var(--border)', background: theme === 'dark' ? 'var(--text-main)' : 'white', color: theme === 'dark' ? 'white' : 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            {theme === 'light' ? <Sun size={16} /> : <Moon size={16} />} {theme === 'light' ? 'Light' : 'Dark'}
                        </button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h4 style={{ fontWeight: '600' }}>System Notifications</h4>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Enable usage alerts and error reports</p>
                        </div>
                        <label className="switch">
                            <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
                            <span className="slider round"></span>
                        </label>
                    </div>
                </div>

                {/* Security & Maintenance */}
                <div className="glass-panel" style={{ padding: '2rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}>
                        <Shield size={20} /> Security & Danger Zone
                    </h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <h4 style={{ fontWeight: '600' }}>Maintenance Mode</h4>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Prevent non-admin users from accessing the system</p>
                        </div>
                        <label className="switch">
                            <input type="checkbox" checked={maintenanceMode} onChange={(e) => setMaintenanceMode(e.target.checked)} />
                            <span className="slider round"></span>
                        </label>
                    </div>
                    <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                        <button className="btn-primary" style={{ background: 'var(--danger)', width: '100%' }}>
                            Reset Database (Seed Data)
                        </button>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button className="btn-primary" style={{ background: 'var(--text-muted)' }} onClick={() => navigate(-1)}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={18} /> Save Changes
                    </button>
                </div>

            </div>

            {/* Simple CSS for Switch Toggle */}
            <style>{`
                .switch {
                    position: relative;
                    display: inline-block;
                    width: 50px;
                    height: 26px;
                }
                .switch input {
                    opacity: 0;
                    width: 0;
                    height: 0;
                }
                .slider {
                    position: absolute;
                    cursor: pointer;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: #ccc;
                    transition: .4s;
                }
                .slider:before {
                    position: absolute;
                    content: "";
                    height: 18px;
                    width: 18px;
                    left: 4px;
                    bottom: 4px;
                    background-color: white;
                    transition: .4s;
                }
                input:checked + .slider {
                    background-color: var(--primary);
                }
                input:checked + .slider:before {
                    transform: translateX(24px);
                }
                .slider.round {
                    border-radius: 34px;
                }
                .slider.round:before {
                    border-radius: 50%;
                }
            `}</style>
        </div>
    );
};

export default SystemSettings;

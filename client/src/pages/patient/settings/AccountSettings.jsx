
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Phone, LogOut, CheckCircle, AlertTriangle } from 'lucide-react';
import api from '../../../services/api';

const AccountSettings = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            alert('New passwords do not match');
            return;
        }

        try {
            await api.put('/patients/profile/password', {
                currentPassword: passwords.current,
                newPassword: passwords.new
            });
            alert('Password changed successfully');
            setPasswords({ current: '', new: '', confirm: '' });
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Failed to update password');
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>Account Settings</h1>

            <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>

                {/* Change Password Section */}
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Lock size={20} color="var(--primary)" /> Change Password
                    </h2>
                    <form onSubmit={handlePasswordChange} style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Current Password</label>
                            <input
                                type="password"
                                className="input-field"
                                value={passwords.current}
                                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>New Password</label>
                            <input
                                type="password"
                                className="input-field"
                                value={passwords.new}
                                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Confirm New Password</label>
                            <input
                                type="password"
                                className="input-field"
                                value={passwords.confirm}
                                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>Update Password</button>
                    </form>
                </section>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '2rem 0' }} />

                {/* Verification Section */}
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Verification Status</h2>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {/* Email */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.5)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '0.5rem', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '50%', color: 'var(--primary)' }}>
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p style={{ fontWeight: '500' }}>Email Address</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{user?.email || 'user@example.com'}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: '500' }}>
                                <CheckCircle size={18} /> Verified
                            </div>
                        </div>

                        {/* Phone */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.5)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '0.5rem', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '50%', color: 'var(--secondary)' }}>
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p style={{ fontWeight: '500' }}>Phone Number</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>+91 98765 43210</p>
                                </div>
                            </div>
                            <button className="btn-primary" style={{ background: 'transparent', color: 'var(--warning)', border: '1px solid var(--warning)', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Verify Now
                            </button>
                        </div>
                    </div>
                </section>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '2rem 0' }} />

                {/* Danger / Logout Zone */}
                <section>
                    <button
                        onClick={handleLogout}
                        className="btn-primary"
                        style={{ background: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', justifyContent: 'center' }}
                    >
                        <LogOut size={20} /> Log Out
                    </button>
                    <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        This will safely sign you out of your account on this device.
                    </p>
                </section>

            </div>
        </div>
    );
};

export default AccountSettings;

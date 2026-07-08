
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, DollarSign, FileText, UserPlus, Settings, Activity, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/full_logo_big.png';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Mock System Stats
    const stats = [
        { label: 'Total Patients', value: '1,284', icon: <Users size={24} />, color: 'var(--primary)', bg: 'rgba(79, 70, 229, 0.1)' },
        { label: 'Total Revenue', value: '$124,500', icon: <DollarSign size={24} />, color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' },
        { label: 'Pending Reports', value: '12', icon: <FileText size={24} />, color: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.1)' },
        { label: 'Active Staff', value: '45', icon: <Shield size={24} />, color: 'var(--secondary)', bg: 'rgba(236, 72, 153, 0.1)' },
    ];

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={logo} alt="Sanjeevani Symbol" style={{ height: '180px', objectFit: 'contain' }} />
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>Admin Control Panel</p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>
                        <p style={{ fontWeight: '600' }}>Admin Account</p>
                        <p style={{ color: 'var(--text-muted)' }}>Super User Access</p>
                    </div>
                    <button onClick={logout} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Logout</button>
                </div>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {stats.map((stat, index) => (
                    <div key={index} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ padding: '1rem', borderRadius: '50%', background: stat.bg, color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{stat.label}</p>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

                {/* Main Content Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Management Sections */}
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>System Management</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <button
                                onClick={() => navigate('/admin/users')}
                                className="btn-primary"
                                style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', height: 'auto', background: 'white', color: 'var(--text-main)', border: '1px solid var(--border)' }}
                            >
                                <div style={{ padding: '1rem', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '50%', color: 'var(--primary)' }}>
                                    <UserPlus size={32} />
                                </div>
                                <span style={{ fontWeight: '600' }}>Manage Users</span>
                            </button>
                            <button
                                onClick={() => navigate('/admin/reports')}
                                className="btn-primary"
                                style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', height: 'auto', background: 'white', color: 'var(--text-main)', border: '1px solid var(--border)' }}
                            >
                                <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '50%', color: 'var(--warning)' }}>
                                    <FileText size={32} />
                                </div>
                                <span style={{ fontWeight: '600' }}>Lab Reports</span>
                            </button>
                            <button
                                onClick={() => navigate('/admin/analytics')}
                                className="btn-primary"
                                style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', height: 'auto', background: 'white', color: 'var(--text-main)', border: '1px solid var(--border)' }}
                            >
                                <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', color: 'var(--primary)' }}>
                                    <Activity size={32} />
                                </div>
                                <span style={{ fontWeight: '600' }}>Analytics</span>
                            </button>
                            <button
                                onClick={() => navigate('/admin/settings')}
                                className="btn-primary"
                                style={{ flex: 1, minWidth: '200px', background: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1.5rem', fontSize: '1.1rem' }}
                            >
                                <Settings size={24} /> System Settings
                            </button>
                        </div>
                    </div>

                    {/* Recent System Activity */}
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>System Activity Log</h2>
                            <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>View Full Log</button>
                        </div>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {[
                                { action: 'Security Alert', detail: 'Failed login attempt from IP 192.168.1.45', time: 'Just now', type: 'warning' },
                                { action: 'New User Registered', detail: 'Patient: John Doe (ID: #1298)', time: '5 mins ago', type: 'info' },
                                { action: 'Report Uploaded', detail: 'Lab Report for Alice Smith (Blood Test)', time: '15 mins ago', type: 'success' },
                                { action: 'System Maintenance', detail: 'Database backup completed successfully', time: '1 hour ago', type: 'success' },
                                { action: 'Appointment Cancelled', detail: 'Dr. House / Patient: Bob Jones', time: '2 hours ago', type: 'warning' },
                                { action: 'Shift Change', detail: 'Receptionist: Jane -> Mary', time: '4 hours ago', type: 'info' },
                            ].map((log, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                                    <div style={{ padding: '0.5rem', borderRadius: '50%', background: log.type === 'warning' ? 'rgba(239, 68, 68, 0.1)' : log.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)' }}>
                                        <Activity size={18} color={log.type === 'warning' ? 'var(--danger)' : log.type === 'success' ? 'var(--success)' : 'var(--primary)'} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{log.action}</p>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.time}</span>
                                        </div>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{log.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Sidebar: Server Status (Mock) */}
                <aside style={{ display: 'grid', gap: '1.5rem', height: 'fit-content' }}>
                    <div className="glass-panel" style={{ padding: '1.5rem', background: 'var(--text-main)', color: 'white' }}>
                        <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>System Health</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>CPU Usage</span>
                            <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>12%</span>
                        </div>
                        <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px', marginBottom: '1rem' }}>
                            <div style={{ width: '12%', height: '100%', background: 'var(--success)', borderRadius: '2px' }}></div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>Memory</span>
                            <span style={{ fontWeight: 'bold', color: 'var(--warning)' }}>64%</span>
                        </div>
                        <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px', marginBottom: '1rem' }}>
                            <div style={{ width: '64%', height: '100%', background: 'var(--warning)', borderRadius: '2px' }}></div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>Storage</span>
                            <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>45%</span>
                        </div>
                        <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}>
                            <div style={{ width: '45%', height: '100%', background: 'var(--primary)', borderRadius: '2px' }}></div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default AdminDashboard;

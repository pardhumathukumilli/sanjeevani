
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Activity, DollarSign, Calendar, Clock, ChevronRight, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/full_logo_big.png';

const DoctorDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Quiet Mode State
    const [isQuietMode, setIsQuietMode] = useState(false);

    // Mock Stats
    const stats = [
        { label: 'Patients Today', value: '18', icon: <Users size={24} />, color: 'var(--primary)', bg: 'rgba(79, 70, 229, 0.1)', link: '/doctor/queue' },
        { label: 'Operations', value: '3', icon: <Activity size={24} />, color: 'var(--danger)', bg: 'rgba(239, 68, 68, 0.1)' },
        { label: 'Earnings', value: '$2,400', icon: <DollarSign size={24} />, color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' },
    ];

    // Real Appointments
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const { data } = await import('../../services/api').then(m => m.default.get('/appointments/doctor'));
                // Transform data if needed to match UI expectations
                const formatted = data.map(appt => ({
                    id: appt.id,
                    patient: appt.patient?.fullName || 'Unknown',
                    age: appt.patient?.age || '-',
                    time: new Date(appt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    type: appt.type || 'Normal',
                    status: appt.status
                }));
                setAppointments(formatted);
            } catch (err) {
                console.error("Failed to fetch appointments", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={logo} alt="Sanjeevani Symbol" style={{ height: '180px', objectFit: 'contain' }} />
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>Dr. {user?.name || 'Doctor'} • General Hospital</p>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>

                    {/* Quiet Mode Toggle */}
                    <div
                        onClick={() => setIsQuietMode(!isQuietMode)}
                        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', background: isQuietMode ? 'var(--primary)' : 'rgba(0,0,0,0.05)', padding: '0.5rem 1rem', borderRadius: '50px', transition: 'all 0.3s' }}
                    >
                        {isQuietMode ? <EyeOff size={18} color="white" /> : <Eye size={18} color="var(--text-muted)" />}
                        <span style={{ fontSize: '0.9rem', color: isQuietMode ? 'white' : 'var(--text-muted)', fontWeight: '600' }}>{isQuietMode ? 'Focus Mode On' : 'Focus Mode'}</span>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontWeight: '500' }}>{new Date().toLocaleDateString()}</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Status: <span style={{ color: 'var(--success)' }}>Online</span></p>
                    </div>
                    <button onClick={logout} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Logout</button>
                </div>
            </header>

            {/* Stats Grid - Hidden in Quiet Mode */}
            {!isQuietMode && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem', transition: 'all 0.5s ease' }}>
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="glass-panel"
                            style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: stat.link ? 'pointer' : 'default' }}
                            onClick={() => stat.link && navigate(stat.link)}
                        >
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
            )}

            <div style={{ display: 'grid', gridTemplateColumns: isQuietMode ? '1fr' : '2fr 1fr', gap: '2rem', transition: 'grid-template-columns 0.5s ease' }}>

                {/* Main Content: Today's Appointments */}
                <section className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Patient Queue</h2>
                        <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            View All <ChevronRight size={16} />
                        </button>
                    </div>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {appointments.map(appt => (
                            <div key={appt.id} style={{ padding: '1rem', background: 'var(--surface)', borderRadius: 'var(--radius)', borderLeft: `4px solid ${appt.type === 'Emergency' ? 'var(--danger)' : 'var(--primary)'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <User size={20} color="var(--text-muted)" />
                                    </div>
                                    <div>
                                        <h4 style={{ fontWeight: '600' }}>{appt.patient}</h4>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{appt.age} yrs • {appt.type}</p>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', justifyContent: 'flex-end' }}>
                                        <Clock size={14} color="var(--text-muted)" />
                                        <span>{appt.time}</span>
                                    </div>
                                    <button
                                        onClick={() => navigate(`/doctor/consultation/${appt.id}`)}
                                        className="btn-primary"
                                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', borderRadius: '1rem' }}
                                    >
                                        Start Consult
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Sidebar - Hidden in Quiet Mode */}
                {!isQuietMode && (
                    <aside style={{ display: 'grid', gap: '1.5rem', height: 'fit-content' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', cursor: 'pointer' }} onClick={() => navigate('/doctor/schedule')}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                <Calendar size={24} />
                            </div>
                            <h3 style={{ fontWeight: '600' }}>Manage Schedule</h3>
                        </div>

                        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', cursor: 'pointer' }} onClick={() => navigate('/doctor/profile')}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                <User size={24} />
                            </div>
                            <h3 style={{ fontWeight: '600' }}>Profile & Settings</h3>
                        </div>
                    </aside>
                )}

            </div>
        </div>
    );
};
export default DoctorDashboard;

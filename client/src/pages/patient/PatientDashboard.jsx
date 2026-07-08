
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, FileText, User, Bell, CreditCard, Activity, Watch, ShieldAlert, CheckCircle, Video } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AiAssistant from '../../components/AiAssistant';
import logo from '../../assets/full_logo_big.png';
import axios from 'axios';

import PaymentModal from '../../components/PaymentModal';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const PatientDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showPayment, setShowPayment] = useState(false);
    
    // Live data states
    const [disasters, setDisasters] = useState([]);
    const [medications, setMedications] = useState([]);
    const [smartwatchHeartRate, setSmartwatchHeartRate] = useState(72);

    useEffect(() => {
        fetchDashboardData();
        
        // Simulating watch HR fluctuation if connected
        const hrInterval = setInterval(() => {
            setSmartwatchHeartRate(prev => {
                const delta = Math.random() > 0.5 ? 1 : -1;
                return Math.max(65, Math.min(85, prev + delta));
            });
        }, 3000);

        return () => clearInterval(hrInterval);
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Patient profile ID is 1
            const patientId = 1;
            
            // Fetch active disasters
            const disRes = await axios.get(`${API_URL}/emergency/disaster-alerts`, { withCredentials: true });
            setDisasters(disRes.data);

            // Fetch medications
            const medRes = await axios.get(`${API_URL}/emergency/medications/${patientId}`, { withCredentials: true });
            setMedications(medRes.data);
        } catch (error) {
            console.error('Failed to load patient dashboard live data', error);
        }
    };

    const toggleMedication = async (id, currentStatus) => {
        try {
            await axios.put(`${API_URL}/emergency/medications/${id}/take`, { taken: !currentStatus }, { withCredentials: true });
            fetchDashboardData();
        } catch (error) {
            console.error('Failed to update medication status', error);
        }
    };

    const menuItems = [
        { title: 'Normal Appointment', icon: <Calendar />, path: '/patient/book-appointment' },
        { title: 'Emergency Appointment', icon: <Activity className="text-red-500" />, path: '/patient/emergency' },
        { title: 'Smartwatch & IoT', icon: <Watch className="text-green-500" />, path: '/patient/smartwatch' },
        { title: 'SOS Emergency HUD', icon: <ShieldAlert className="text-red-500 animate-pulse" />, path: '/patient/sos' },
        { title: 'ICU Beds Finder', icon: <Activity className="text-blue-500" />, path: '/patient/icu-beds' },
        { title: 'Video Consultation', icon: <Video className="text-indigo-500" />, path: '/patient/video-consultation' },
        { title: 'Medical History', icon: <FileText />, path: '/patient/history' },
        { title: 'Notifications', icon: <Bell />, path: '/patient/notifications' },
        { title: 'My Profile', icon: <User />, path: '/patient/profile' },
        { title: 'Account Settings', icon: <User />, path: '/patient/settings' },
        { title: 'Payments & Bills', icon: <CreditCard />, path: '/patient/payments' },
    ];

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            
            {/* Flashing Disaster Alerts Banner */}
            {disasters.map(dis => (
                <div 
                    key={dis.id} 
                    style={{ 
                        background: 'linear-gradient(90deg, #ef4444 0%, #b91c1c 100%)', 
                        color: 'white', 
                        padding: '1rem 1.5rem', 
                        borderRadius: '12px', 
                        marginBottom: '1.5rem',
                        boxShadow: '0 10px 25px rgba(239, 68, 68, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '15px'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <ShieldAlert size={28} className="animate-bounce" />
                        <div>
                            <strong style={{ fontSize: '1.1rem' }}>ENVIRONMENT CRISIS WARNING: {dis.title}</strong>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.9rem', opacity: 0.9 }}>
                                {dis.description} 
                                {dis.evacuationRoute && <span> | <strong>Evacuation Route:</strong> {dis.evacuationRoute}</span>}
                            </p>
                        </div>
                    </div>
                    <button 
                        className="btn-primary" 
                        style={{ backgroundColor: 'white', color: '#b91c1c', border: 'none', padding: '6px 15px', fontWeight: 'bold' }}
                        onClick={() => navigate('/patient/smartwatch')}
                    >
                        Sync Watch
                    </button>
                </div>
            ))}

            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={logo} alt="Sanjeevani Symbol" style={{ height: '180px', objectFit: 'contain' }} />
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>Hello, {user?.name || 'Patient'}</p>
                    </div>
                </div>
                <button onClick={logout} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }}>Logout</button>
            </header>

            {/* Smartwatch Live Sync status card */}
            <div className="glass-panel animate-pulse" style={{ padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Watch size={20} className="text-green-500" />
                    <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Smartwatch Wearable Connected</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.95rem', color: '#ef4444', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Activity size={16} /> {smartwatchHeartRate} BPM
                    </span>
                    <button 
                        className="btn-primary" 
                        style={{ padding: '4px 10px', fontSize: '0.8rem', backgroundColor: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)' }}
                        onClick={() => navigate('/patient/smartwatch')}
                    >
                        Open Controller
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {menuItems.map((item, index) => (
                    <div
                        key={index}
                        className="glass-panel"
                        style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', transition: 'transform 0.2s' }}
                        onClick={() => navigate(item.path)}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div style={{ padding: '0.8rem', background: 'var(--accent)', borderRadius: '50%', color: 'var(--primary)', display: 'flex' }}>
                            {item.icon}
                        </div>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '600' }}>{item.title}</h3>
                    </div>
                ))}
            </div>

            {/* Split layout: Quick Actions & Medication Reminders */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                
                <section className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: '600' }}>Quick Actions</h2>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <button className="btn-primary" onClick={() => navigate('/patient/book-appointment')}>Book New Appointment</button>
                            <button
                                className="btn-primary"
                                style={{ backgroundColor: '#10b981', color: 'white' }}
                                onClick={() => setShowPayment(true)}
                            >
                                Pay Pending Bill (₹500)
                            </button>
                        </div>
                    </div>
                </section>

                <section className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Bell className="text-blue-500" /> Daily Medication Intake Checklist
                    </h2>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {medications.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No active medication Reminders scheduled.</p>
                        ) : (
                            medications.map(med => (
                                <div 
                                    key={med.id} 
                                    style={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'space-between', 
                                        padding: '10px 12px', 
                                        background: 'rgba(255,255,255,0.02)', 
                                        borderRadius: '8px',
                                        borderLeft: med.taken ? '4px solid #10b981' : '4px solid #3b82f6'
                                    }}
                                >
                                    <div>
                                        <span style={{ fontWeight: '600', fontSize: '0.95rem', color: med.taken ? 'var(--text-muted)' : 'var(--text)', textDecoration: med.taken ? 'line-through' : 'none' }}>
                                            {med.medicineName}
                                        </span>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
                                            Dosage: {med.dosage} | Time: {med.time}
                                        </span>
                                    </div>
                                    <button 
                                        onClick={() => toggleMedication(med.id, med.taken)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: med.taken ? '#10b981' : '#3b82f6' }}
                                    >
                                        <CheckCircle size={20} className={med.taken ? 'fill-current' : ''} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </section>

            </div>

            <AiAssistant />

            <PaymentModal
                isOpen={showPayment}
                onClose={() => setShowPayment(false)}
                amount={500}
                patientName={user?.name || "John Doe"}
                description="Consultation Fee - Feb 2026"
            />
        </div>
    );
};

export default PatientDashboard;

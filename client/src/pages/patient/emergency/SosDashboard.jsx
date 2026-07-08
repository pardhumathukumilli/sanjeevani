import React, { useState, useEffect, useRef } from 'react';
import { AlertOctagon, ShieldAlert, Navigation, ArrowLeft, Phone, Info, CheckCircle2, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const SosDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [activeSOS, setActiveSOS] = useState(null);
    const [booking, setBooking] = useState(null);
    const [isTriggering, setIsTriggering] = useState(false);
    const [progress, setProgress] = useState(0); // Progress along the path (0 to 100)

    // Poll for active SOS and Ambulance Booking status
    useEffect(() => {
        checkStatus();
        const statusPoll = setInterval(checkStatus, 3000);
        return () => clearInterval(statusPoll);
    }, []);

    // Simulated ambulance movement along path
    useEffect(() => {
        if (booking && booking.status === 'DISPATCHED') {
            const moveInterval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(moveInterval);
                        completeBooking(booking.id);
                        return 100;
                    }
                    return prev + 2; // Increments of 2%
                });
            }, 1000); // Takes ~50 seconds to complete
            return () => clearInterval(moveInterval);
        }
    }, [booking]);

    const checkStatus = async () => {
        try {
            // Fetch active SOS for patient (id = 1)
            const sosRes = await axios.get(`${API_URL}/emergency/sos`, { withCredentials: true });
            const mySOS = sosRes.data.find(s => s.patientId === 1 && s.status === 'ACTIVE');
            setActiveSOS(mySOS);

            // Fetch active ambulance booking
            const bookingRes = await axios.get(`${API_URL}/emergency/ambulance/booking/1`, { withCredentials: true });
            setBooking(bookingRes.data);

            if (!bookingRes.data) {
                setProgress(0);
            }
        } catch (error) {
            console.error('Error checking emergency status', error);
        }
    };

    const triggerManualSOS = async () => {
        setIsTriggering(true);
        try {
            await axios.post(`${API_URL}/emergency/sos`, {
                patientId: 1,
                patientName: user?.name || 'Gauri Malhotra',
                lat: 17.3950,
                lng: 78.4800,
                heartRate: 110,
                movement: 'NORMAL',
                aiCondition: 'CRITICAL'
            }, { withCredentials: true });
            
            // Recheck status immediately
            setTimeout(() => {
                checkStatus();
                setIsTriggering(false);
            }, 1000);
        } catch (error) {
            console.error('Failed to trigger manual SOS', error);
            setIsTriggering(false);
        }
    };

    const completeBooking = async (id) => {
        try {
            await axios.put(`${API_URL}/emergency/ambulance/booking/${id}/status`, { status: 'COMPLETED' }, { withCredentials: true });
            
            // Resolve the active SOS alert as well
            if (activeSOS) {
                await axios.put(`${API_URL}/emergency/sos/${activeSOS.id}/resolve`, {}, { withCredentials: true });
            }
            checkStatus();
        } catch (error) {
            console.error('Failed to complete ambulance booking', error);
        }
    };

    // Calculate ambulance position on our high-tech HUD grid map based on progress
    // The path starts at top-left (X: 10%, Y: 10%) and ends at center-right (X: 75%, Y: 60%)
    const startX = 20;
    const startY = 20;
    const endX = 75;
    const endY = 65;
    
    // Linearly interpolate positions
    const ambX = startX + (endX - startX) * (progress / 100);
    const ambY = startY + (endY - startY) * (progress / 100);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <button 
                onClick={() => navigate('/patient/dashboard')} 
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1.5rem', fontWeight: '500' }}
            >
                <ArrowLeft size={18} /> Back to Dashboard
            </button>

            <header style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2.25rem', fontWeight: '700', color: '#ef4444', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShieldAlert size={36} className={activeSOS ? 'animate-pulse' : ''} />
                    Sanjeevani SOS Emergency Center
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>
                    Immediate emergency dispatch, artificial intelligence triage evaluation, and real-time live ambulance GPS coordinate mapping.
                </p>
            </header>

            {!activeSOS && !booking ? (
                // Safe State - Big Trigger Button
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    
                    <button 
                        disabled={isTriggering}
                        onClick={triggerManualSOS}
                        style={{
                            width: '200px',
                            height: '200px',
                            borderRadius: '50%',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            border: '10px solid rgba(239, 68, 68, 0.2)',
                            fontSize: '2rem',
                            fontWeight: '800',
                            cursor: 'pointer',
                            boxShadow: '0 0 50px rgba(239, 68, 68, 0.4)',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 0 60px rgba(239, 68, 68, 0.6)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 0 50px rgba(239, 68, 68, 0.4)';
                        }}
                    >
                        <AlertOctagon size={48} className="animate-pulse" />
                        {isTriggering ? 'SENDING...' : 'TRIGGER SOS'}
                    </button>
                    
                    <p style={{ marginTop: '2rem', color: 'var(--text-muted)', fontSize: '1.1rem', textAlign: 'center', maxWidth: '500px' }}>
                        Press the button above to manually request assistance. 
                        If synced with your Smartwatch, SOS will trigger automatically in the event of an abnormal ECG or sudden fall.
                    </p>
                </div>
            ) : (
                // Active Emergency State - HUD & Maps
                <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '2rem' }}>
                    
                    {/* Simulated High Tech Map */}
                    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#070a13' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', color: '#ff4d4d' }}>
                            <Navigation className="animate-pulse" /> Live Tracking Telemetry Map
                        </h3>
                        
                        {/* HUD GRID MAP */}
                        <div style={{
                            height: '350px',
                            background: '#090e1a',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 77, 77, 0.2)',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)'
                        }}>
                            {/* HUD Grid overlay lines */}
                            <div style={{
                                position: 'absolute',
                                width: '100%',
                                height: '100%',
                                backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                                backgroundSize: '25px 25px'
                            }} />

                            {/* Simulated Roads/Paths using SVG */}
                            <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
                                <line 
                                    x1={`${startX}%`} y1={`${startY}%`} 
                                    x2={`${endX}%`} y2={`${endY}%`} 
                                    stroke="rgba(59, 130, 246, 0.3)" 
                                    strokeWidth="6" 
                                    strokeLinecap="round" 
                                />
                                <line 
                                    x1={`${startX}%`} y1={`${startY}%`} 
                                    x2={`${endX}%`} y2={`${endY}%`} 
                                    stroke="#3b82f6" 
                                    strokeWidth="3" 
                                    strokeDasharray="5,5"
                                    strokeLinecap="round"
                                />
                            </svg>

                            {/* Patient Marker (Home/Target Location) */}
                            <div style={{
                                position: 'absolute',
                                left: `${endX}%`,
                                top: `${endY}%`,
                                transform: 'translate(-50%, -50%)',
                                zIndex: 10,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}>
                                <div style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    backgroundColor: '#ef4444',
                                    border: '3px solid white',
                                    boxShadow: '0 0 15px #ef4444'
                                }} className="animate-ping" />
                                <span style={{
                                    background: 'rgba(239, 68, 68, 0.9)',
                                    color: 'white',
                                    fontSize: '0.65rem',
                                    padding: '2px 6px',
                                    borderRadius: '4px',
                                    marginTop: '4px',
                                    fontWeight: 'bold',
                                    whiteSpace: 'nowrap'
                                }}>
                                    PATIENT (SOS)
                                </span>
                            </div>

                            {/* Dispatch Base (Ambulance Start Location) */}
                            <div style={{
                                position: 'absolute',
                                left: `${startX}%`,
                                top: `${startY}%`,
                                transform: 'translate(-50%, -50%)',
                                opacity: 0.6
                            }}>
                                <div style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    backgroundColor: '#9ca3af',
                                    border: '2px solid white'
                                }} />
                                <span style={{
                                    color: '#9ca3af',
                                    fontSize: '0.6rem',
                                    marginTop: '2px',
                                    display: 'block'
                                }}>
                                    BASE
                                </span>
                            </div>

                            {/* Moving Ambulance Marker */}
                            {booking && booking.status === 'DISPATCHED' && (
                                <div style={{
                                    position: 'absolute',
                                    left: `${ambX}%`,
                                    top: `${ambY}%`,
                                    transform: 'translate(-50%, -50%)',
                                    zIndex: 20,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    transition: 'left 1s linear, top 1s linear'
                                }}>
                                    <div style={{
                                        background: '#3b82f6',
                                        color: 'white',
                                        padding: '5px',
                                        borderRadius: '50%',
                                        border: '2px solid white',
                                        boxShadow: '0 0 15px #3b82f6',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Navigation size={14} style={{ transform: 'rotate(45deg)' }} />
                                    </div>
                                    <span style={{
                                        background: 'rgba(59, 130, 246, 0.9)',
                                        color: 'white',
                                        fontSize: '0.65rem',
                                        padding: '2px 6px',
                                        borderRadius: '4px',
                                        marginTop: '4px',
                                        fontWeight: 'bold',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        AMBULANCE ({booking.ambulance?.vehicleNumber})
                                    </span>
                                </div>
                            )}

                        </div>

                        {/* Real-time ETA */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px' }}>
                            <div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>ESTIMATED ARRIVAL TIME</span>
                                <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#3b82f6' }}>
                                    {booking?.status === 'DISPATCHED' ? `${Math.max(1, Math.ceil(booking.eta * (1 - progress/100)))} mins` : 'Assigning...'}
                                </span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>STATUS</span>
                                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#10b981' }}>
                                    {booking?.status || 'REQUESTED'}
                                </span>
                            </div>
                        </div>

                    </div>

                    {/* AI Diagnostics & System Coordination */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        {/* Live Vitals Data (synced from active SOS payload) */}
                        <div className="glass-panel" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.2rem' }}>
                                <Heart className="text-red-500 fill-current animate-pulse" /> Live Telemetry Vitals
                            </h3>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>HEART RATE</span>
                                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ef4444' }}>{activeSOS?.heartRate || '75'} BPM</span>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>PATIENT STATE</span>
                                    <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#f59e0b' }}>{activeSOS?.movement || 'NORMAL'}</span>
                                </div>
                            </div>

                            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '12px', borderRadius: '10px', marginTop: '1rem', display: 'flex', gap: '10px', alignItems: 'start' }}>
                                <Info size={18} className="text-red-400" />
                                <div>
                                    <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', color: '#fca5a5', fontWeight: 'bold' }}>
                                        AI Evaluation: {activeSOS?.aiCondition || 'CRITICAL'}
                                    </h4>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        Smartwatch detected critical anomaly. Response prioritized in queue. Emergency room alerted.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Dispatch Coordination Pipeline steps */}
                        <div className="glass-panel" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.2rem' }}>
                                Dispatch Pipeline Flow
                            </h3>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
                                    <CheckCircle2 size={18} className="text-green-500" />
                                    <div>
                                        <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>Step 1: AI Vitals Validation</h4>
                                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Smartwatch detected fall & abnormal pulse. Confirmed critical.</p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
                                    <CheckCircle2 size={18} className="text-green-500" />
                                    <div>
                                        <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>Step 2: Emergency SOS Broadcasted</h4>
                                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location and identity coordinates shared with hospital and emergency dispatch.</p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
                                    <CheckCircle2 size={18} className={booking?.status === 'DISPATCHED' ? 'text-blue-500 animate-pulse' : 'text-green-500'} />
                                    <div>
                                        <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>Step 3: Ambulance Dispatched</h4>
                                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            {booking?.ambulance ? `${booking.ambulance.driverName} (${booking.ambulance.vehicleNumber}) en-route.` : 'Assigning nearest ambulance...'}
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '10px', alignItems: 'start' }}>
                                    <CheckCircle2 size={18} className={booking?.status === 'COMPLETED' ? 'text-green-500' : 'text-gray-500'} />
                                    <div>
                                        <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>Step 4: Apollo ICU Bed Reserved</h4>
                                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Emergency reception pre-booked ICU Bed #4 for immediate incoming treatment.</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Contacts & Help numbers */}
                        <div className="glass-panel" style={{ padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <Phone className="text-green-500 animate-pulse" />
                                <div>
                                    <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>Emergency Hotline</h4>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sanjeevani Dispatch Desk</span>
                                </div>
                            </div>
                            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#10b981' }}>+91 98765 43210</span>
                        </div>

                        <button 
                            className="btn-primary" 
                            style={{ backgroundColor: '#1f2937', color: 'white', padding: '12px' }}
                            onClick={() => {
                                if (booking) completeBooking(booking.id);
                                else resetVitals();
                            }}
                        >
                            Cancel SOS / Emergency Resolved
                        </button>

                    </div>

                </div>
            )}
        </div>
    );
};

export default SosDashboard;

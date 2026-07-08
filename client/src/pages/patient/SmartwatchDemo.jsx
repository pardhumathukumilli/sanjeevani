import React, { useState, useEffect, useRef } from 'react';
import { Heart, Activity, Watch, RefreshCw, AlertTriangle, CheckCircle, Bell, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const SmartwatchDemo = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    
    // Watch State
    const [heartRate, setHeartRate] = useState(75);
    const [movement, setMovement] = useState('NORMAL'); // NORMAL, FALLEN, RESTING
    const [aiStatus, setAiStatus] = useState('CONSCIOUS'); // CONSCIOUS, UNCONSCIOUS, CRITICAL
    const [isSOSPending, setIsSOSPending] = useState(false);
    const [sosCountdown, setSosCountdown] = useState(3);
    const [sosTriggered, setSosTriggered] = useState(false);
    const [isSynced, setIsSynced] = useState(true);
    
    // Alerts and reminders from DB
    const [medications, setMedications] = useState([]);
    const [disasters, setDisasters] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [logs, setLogs] = useState([]);

    // Live Chart simulation
    const [chartData, setChartData] = useState(Array(15).fill(75));
    const countdownTimer = useRef(null);

    useEffect(() => {
        if (isSynced) {
            fetchData();
        }
        
        // Simulating normal heartbeat fluctuations
        const interval = setInterval(() => {
            setHeartRate(prev => {
                if (movement === 'FALLEN') {
                    return Math.max(45, prev - Math.floor(Math.random() * 3));
                }
                if (aiStatus === 'CRITICAL') {
                    return Math.min(180, prev + Math.floor(Math.random() * 5) - 1);
                }
                // Normal variance
                const nextVal = prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3);
                return Math.max(60, Math.min(100, nextVal));
            });
        }, 1500);

        return () => {
            clearInterval(interval);
            if (countdownTimer.current) clearInterval(countdownTimer.current);
        };
    }, [movement, aiStatus, isSynced]);

    // Push new heart rates to the chart array
    useEffect(() => {
        setChartData(prev => [...prev.slice(1), heartRate]);
        // Push vitals to console log
        addLog(`Heart Rate: ${heartRate} BPM, Motion: ${movement}`);
    }, [heartRate]);

    const fetchData = async () => {
        try {
            // Get patient profile ID (we know from database patientProfile id is 1 for patient1)
            // In a real scenario, this would come from user profile
            const patientId = 1;
            
            // Fetch Medications
            const medRes = await axios.get(`${API_URL}/emergency/medications/${patientId}`, { withCredentials: true });
            setMedications(medRes.data);

            // Fetch active disasters
            const disRes = await axios.get(`${API_URL}/emergency/disaster-alerts`, { withCredentials: true });
            setDisasters(disRes.data);

            // Fetch upcoming appointments
            const appRes = await axios.get(`${API_URL}/appointments/patient`, { withCredentials: true });
            setAppointments(appRes.data.filter(a => a.status === 'CONFIRMED' || a.status === 'PENDING').slice(0, 1));
        } catch (error) {
            console.error('Error fetching smartwatch sync data', error);
        }
    };

    const addLog = (message) => {
        setLogs(prev => [
            { time: new Date().toLocaleTimeString(), text: message },
            ...prev.slice(0, 12)
        ]);
    };

    // Crisis simulation
    const simulateHeartAttack = () => {
        setMovement('RESTING');
        setHeartRate(155);
        setAiStatus('CRITICAL');
        addLog('⚠️ AI analysis: Abnormal ECG & tachycardia detected. Starting SOS sequence...');
        triggerCountdown();
    };

    const simulateFall = () => {
        setMovement('FALLEN');
        setHeartRate(48);
        setAiStatus('UNCONSCIOUS');
        addLog('🚨 ACCELEROMETER ALERT: Sudden high-G fall detected. Patient is unresponsive.');
        triggerCountdown();
    };

    const resetVitals = () => {
        if (countdownTimer.current) clearInterval(countdownTimer.current);
        setIsSOSPending(false);
        setSosTriggered(false);
        setSosCountdown(3);
        setMovement('NORMAL');
        setHeartRate(75);
        setAiStatus('CONSCIOUS');
        addLog('✅ Vitals reset to normal. SOS tracking cancelled.');
    };

    const triggerCountdown = () => {
        setIsSOSPending(true);
        setSosCountdown(3);
        
        if (countdownTimer.current) clearInterval(countdownTimer.current);
        
        countdownTimer.current = setInterval(() => {
            setSosCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(countdownTimer.current);
                    dispatchSOS();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const dispatchSOS = async () => {
        setIsSOSPending(false);
        setSosTriggered(true);
        addLog('🚨 SOS SENT: Triggering automatic emergency dispatch flow...');
        
        try {
            // Send SOS to server
            await axios.post(`${API_URL}/emergency/sos`, {
                patientId: 1,
                patientName: user?.name || 'Gauri Malhotra',
                lat: 17.3950,
                lng: 78.4800,
                heartRate: heartRate,
                movement: movement,
                aiCondition: aiStatus
            }, { withCredentials: true });

            addLog('📞 Server confirmed SOS. Dispatching nearest ambulance & reserving ICU bed.');
            // Navigate to emergency dashboard
            setTimeout(() => {
                navigate('/patient/sos');
            }, 2000);
        } catch (error) {
            console.error('Failed to trigger automatic SOS', error);
            addLog('❌ Server connection failed. Smartwatch broadcasting via local cell networks.');
        }
    };

    const toggleMedication = async (id, currentStatus) => {
        try {
            await axios.put(`${API_URL}/emergency/medications/${id}/take`, { taken: !currentStatus }, { withCredentials: true });
            fetchData();
            addLog(`💊 Medication reminder updated.`);
        } catch (error) {
            console.error('Failed to update medication', error);
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <button 
                onClick={() => navigate('/patient/dashboard')} 
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1.5rem', fontWeight: '500' }}
            >
                <ArrowLeft size={18} /> Back to Dashboard
            </button>

            <header style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2.25rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                    IoT Smartwatch Integration
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>
                    Demonstrating real-time communication between wearable sensors, AI health monitoring, and the Sanjeevani Emergency Dispatch system.
                </p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'start' }}>
                
                {/* Visual Smartwatch Mockup */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    
                    {/* The Watch Frame */}
                    <div style={{
                        width: '320px',
                        height: '380px',
                        backgroundColor: '#111',
                        borderRadius: '55px',
                        border: '8px solid #333',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 15px rgba(255,255,255,0.1)',
                        position: 'relative',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        color: 'white',
                        overflow: 'hidden',
                        fontFamily: 'system-ui, -apple-system, sans-serif'
                    }}>
                        {/* Status bar */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.8 }}>
                            <span style={{ fontWeight: '600' }}>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Watch size={12} className={isSynced ? 'text-green-400' : 'text-gray-500'} />
                                {isSynced ? 'SYNCED' : 'OFFLINE'}
                            </span>
                        </div>

                        {/* Watch Face UI */}
                        {isSOSPending ? (
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '10px' }}>
                                <AlertTriangle size={48} className="text-red-500 animate-pulse" style={{ marginBottom: '10px' }} />
                                <h3 style={{ fontSize: '1.25rem', color: '#ff4d4d', fontWeight: 'bold' }}>FALL DETECTED</h3>
                                <p style={{ fontSize: '0.85rem', margin: '5px 0' }}>Triggering SOS alert automatically in</p>
                                <div style={{ fontSize: '3rem', fontWeight: '800', color: '#ff4d4d' }}>{sosCountdown}s</div>
                                <button onClick={resetVitals} style={{ background: '#333', border: 'none', color: 'white', padding: '6px 15px', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer', marginTop: '10px' }}>
                                    I am Okay
                                </button>
                            </div>
                        ) : sosTriggered ? (
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                                <AlertTriangle size={48} className="text-red-500 animate-bounce" style={{ marginBottom: '10px' }} />
                                <h3 style={{ fontSize: '1.3rem', color: '#ff4d4d', fontWeight: 'bold' }}>SOS DISPATCHED</h3>
                                <p style={{ fontSize: '0.8rem', opacity: 0.8, margin: '5px 10px' }}>Ambulance is tracking your live GPS location...</p>
                            </div>
                        ) : (
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '10px 0' }}>
                                
                                {/* Pulse Display */}
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.06)', padding: '10px', borderRadius: '15px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Heart size={20} className="text-red-500 fill-current animate-pulse" />
                                        <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>{heartRate}</span>
                                        <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>BPM</span>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ fontSize: '0.75rem', display: 'block', fontWeight: '600', color: aiStatus === 'CRITICAL' ? '#ff4d4d' : aiStatus === 'UNCONSCIOUS' ? '#ff9800' : '#4caf50' }}>
                                            {aiStatus}
                                        </span>
                                        <span style={{ fontSize: '0.65rem', opacity: 0.5 }}>AI CLASSIFIER</span>
                                    </div>
                                </div>

                                {/* Active Disaster Warning on watch face */}
                                {disasters.length > 0 && (
                                    <div style={{ background: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '12px', padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <AlertTriangle size={14} className="text-red-500 animate-pulse" />
                                        <marquee scrollamount="2" style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: '600', width: '220px' }}>
                                            {disasters[0].title}: {disasters[0].description}
                                        </marquee>
                                    </div>
                                )}

                                {/* Medication Reminder / Upcoming Appointment */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                    {medications.some(m => !m.taken) ? (
                                        <div style={{ background: 'rgba(59, 130, 246, 0.15)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '12px', padding: '8px 10px' }}>
                                            <span style={{ fontSize: '0.65rem', opacity: 0.6, display: 'block', fontWeight: 'bold' }}>MEDICINE INTIMATION</span>
                                            <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#60a5fa', display: 'flex', justifyContent: 'space-between' }}>
                                                {medications.find(m => !m.taken)?.medicineName.split(' ')[0]}
                                                <span>{medications.find(m => !m.taken)?.time}</span>
                                            </span>
                                        </div>
                                    ) : appointments.length > 0 ? (
                                        <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '12px', padding: '8px 10px' }}>
                                            <span style={{ fontSize: '0.65rem', opacity: 0.6, display: 'block', fontWeight: 'bold' }}>APPOINTMENT INTIMATION</span>
                                            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#34d399' }}>
                                                Dr. {appointments[0].doctor?.fullName} - {new Date(appointments[0].date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </span>
                                        </div>
                                    ) : (
                                        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '8px 10px', textAlign: 'center', fontSize: '0.75rem', opacity: 0.5 }}>
                                            No pending tasks today
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                        
                        {/* Fake watch strap links */}
                        <div style={{ width: '80px', height: '15px', background: '#222', position: 'absolute', top: '-15px', left: '112px', borderRadius: '5px 5px 0 0' }} />
                        <div style={{ width: '80px', height: '15px', background: '#222', position: 'absolute', bottom: '-15px', left: '112px', borderRadius: '0 0 5px 5px' }} />
                    </div>

                    {/* Simulation Controller Buttons */}
                    <div className="glass-panel" style={{ width: '100%', marginTop: '2rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--primary)' }}>Simulator Controls</h3>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <button className="btn-primary" style={{ backgroundColor: '#ef4444', color: 'white' }} onClick={simulateHeartAttack}>
                                Simulate Heart Attack
                            </button>
                            <button className="btn-primary" style={{ backgroundColor: '#f59e0b', color: 'white' }} onClick={simulateFall}>
                                Simulate Sudden Fall
                            </button>
                        </div>
                        
                        <button className="btn-primary" style={{ backgroundColor: 'var(--text-muted)' }} onClick={resetVitals}>
                            Reset & Clear Simulation
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Connection status:</span>
                            <button 
                                onClick={() => setIsSynced(!isSynced)} 
                                style={{ background: 'none', border: 'none', color: isSynced ? '#10b981' : '#ef4444', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                            >
                                <RefreshCw size={14} className={isSynced ? 'animate-spin' : ''} />
                                {isSynced ? 'CONNECTED' : 'DISCONNECTED'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Simulated Telemetry logs & Patient portal sync */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    
                    {/* Live ECG wave simulation */}
                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                            <Activity className="text-red-500 animate-pulse" /> Live Telemetry ECG Wave
                        </h3>
                        
                        {/* ECG graph container */}
                        <div style={{
                            height: '100px',
                            background: '#090d16',
                            borderRadius: '10px',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%', gap: '3px', width: '100%' }}>
                                {chartData.map((val, idx) => {
                                    // Scale graph based on heart rate
                                    const heightPercent = Math.min(95, Math.max(10, ((val - 40) / 140) * 100));
                                    return (
                                        <div 
                                            key={idx}
                                            style={{
                                                flex: 1,
                                                height: `${heightPercent}%`,
                                                background: aiStatus === 'CRITICAL' ? '#ef4444' : '#10b981',
                                                borderRadius: '3px',
                                                transition: 'height 0.3s ease'
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Synced Medication reminder settings */}
                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                            <Bell className="text-blue-500" /> Synced Medicine Intimations
                        </h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {medications.map((med, index) => (
                                <div 
                                    key={med.id} 
                                    style={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'space-between', 
                                        padding: '12px', 
                                        background: 'rgba(255,255,255,0.03)', 
                                        borderRadius: '10px',
                                        borderLeft: med.taken ? '4px solid #10b981' : '4px solid #3b82f6'
                                    }}
                                >
                                    <div>
                                        <h4 style={{ fontWeight: '600', margin: 0, color: med.taken ? 'var(--text-muted)' : 'var(--text)' }}>
                                            {med.medicineName}
                                        </h4>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            Dosage: {med.dosage} | Scheduled: {med.time}
                                        </span>
                                    </div>
                                    <button 
                                        onClick={() => toggleMedication(med.id, med.taken)}
                                        style={{ 
                                            background: 'none', 
                                            border: 'none', 
                                            cursor: 'pointer', 
                                            color: med.taken ? '#10b981' : '#3b82f6' 
                                        }}
                                    >
                                        <CheckCircle size={22} className={med.taken ? 'fill-current' : ''} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sensor Telemetry Terminal */}
                    <div className="glass-panel" style={{ padding: '1.5rem', background: '#0d1117' }}>
                        <h3 style={{ fontSize: '1rem', fontFamily: 'monospace', color: '#58a6ff', margin: '0 0 10px 0' }}>
                            $ telemetry_logs --stream
                        </h3>
                        <div style={{ 
                            height: '140px', 
                            overflowY: 'auto', 
                            fontFamily: 'monospace', 
                            fontSize: '0.85rem', 
                            color: '#c9d1d9', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '4px' 
                        }}>
                            {logs.map((log, idx) => (
                                <div key={idx}>
                                    <span style={{ color: '#8b949e' }}>[{log.time}]</span> {log.text}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default SmartwatchDemo;

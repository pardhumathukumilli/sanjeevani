import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Play, SkipForward, CheckCircle, AlertCircle, Activity, FileText } from 'lucide-react';
import api from '../../../services/api';

const LiveQueue = () => {
    const navigate = useNavigate();
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPatient, setCurrentPatient] = useState(null);

    // Fetch Queue
    const fetchQueue = async () => {
        try {
            const { data } = await api.get('/appointments/doctor');
            // Filter for Today (Optional, backend might already do it)
            // Filter out completed for the main list, or keep them?
            // Let's keep them but sorted.

            const formatted = data.map(appt => ({
                id: appt.id,
                patient: appt.patient?.fullName || 'Unknown',
                age: appt.patient?.age || '-',
                gender: appt.patient?.gender ? appt.patient.gender.charAt(0) : '-',
                token: appt.tokenNumber || '-',
                status: appt.status,
                type: appt.type || 'Normal'
            }));

            // Logic to determine current patient (First one IN_PROGRESS, or first PENDING)
            const inProgress = formatted.find(p => p.status === 'IN_PROGRESS');
            const nextPending = formatted.find(p => p.status === 'PENDING');

            if (inProgress) {
                setCurrentPatient(inProgress);
            } else if (nextPending && !currentPatient) {
                // If nobody is in progress, do we auto-select? No, let doctor click "Start".
                // But for "Finish & Next" flow, we might want to know who is next.
            }

            setQueue(formatted);
        } catch (err) {
            console.error("Failed to fetch queue", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQueue();
        const interval = setInterval(fetchQueue, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await api.put(`/appointments/${id}/status`, { status: newStatus });
            fetchQueue(); // Refresh
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleNext = async () => {
        if (!currentPatient) return;

        // 1. Mark current as Completed
        await handleStatusUpdate(currentPatient.id, 'COMPLETED');
        setCurrentPatient(null);

        // 2. Find next waiting and mark In Progress (Optional, or just let user click)
        const next = queue.find(p => p.status === 'PENDING' && p.id !== currentPatient.id);
        if (next) {
            if (window.confirm(`Start consultation for next patient: ${next.patient} (Token: ${next.token})?`)) {
                await handleStatusUpdate(next.id, 'IN_PROGRESS');
                setCurrentPatient({ ...next, status: 'IN_PROGRESS' });
            }
        } else {
            alert('Queue finished! No more patients waiting.');
        }
    };

    const handleStart = async (patient) => {
        if (currentPatient && currentPatient.id !== patient.id) {
            alert('Please finish the current patient first.');
            return;
        }
        await handleStatusUpdate(patient.id, 'IN_PROGRESS');
        setCurrentPatient({ ...patient, status: 'IN_PROGRESS' });
        navigate(`/doctor/consultation/${patient.id}`);
    };

    // Vials Mock
    const handleAddVitals = () => {
        const vitals = prompt("Enter Vitals (BP, Temp, Pulse):", "BP: 120/80, Temp: 98.6F, Pulse: 72");
        if (vitals) {
            alert("Vitals saved successfully! (Mock)");
        }
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Live OPD Queue</h1>
                <div style={{ padding: '0.5rem 1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '10px', height: '10px', background: 'var(--success)', borderRadius: '50%' }}></div>
                    Live Now
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

                {/* Current Patient Highlight */}
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', border: '2px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', background: 'var(--primary)', color: 'white', padding: '0.5rem', fontSize: '0.875rem', fontWeight: '600' }}>
                        CURRENTLY SERVING
                    </div>

                    {currentPatient ? (
                        <div style={{ marginTop: '2rem' }}>
                            <div style={{ width: '100px', height: '100px', background: '#e2e8f0', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={48} color="var(--text-muted)" />
                            </div>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{currentPatient.patient}</h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Token: <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{currentPatient.token}</span></p>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <span style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', fontSize: '0.875rem' }}>{currentPatient.age} Yrs / {currentPatient.gender}</span>
                                <span style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', background: currentPatient.type === 'Emergency' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(79, 70, 229, 0.1)', color: currentPatient.type === 'Emergency' ? 'var(--danger)' : 'var(--primary)', fontSize: '0.875rem' }}>{currentPatient.type}</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={() => navigate(`/doctor/consultation/${currentPatient.id}`)}>
                                    <Play size={18} /> Open Consult
                                </button>
                                <button className="btn-primary" style={{ background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={handleNext}>
                                    <CheckCircle size={18} /> Finish & Next
                                </button>
                            </div>

                            <button onClick={handleAddVitals} style={{ width: '100%', padding: '0.75rem', border: '1px dashed var(--primary)', background: 'transparent', color: 'var(--primary)', borderRadius: '0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <Activity size={18} /> Add Vitals & Notes
                            </button>
                        </div>
                    ) : (
                        <div style={{ padding: '4rem 0', color: 'var(--text-muted)' }}>
                            <p>No patient currently selected.</p>
                            <p style={{ fontSize: '0.875rem' }}>Select a patient from the waiting list to start.</p>
                        </div>
                    )}
                </div>

                {/* Waiting List */}
                <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', height: 'fit-content' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', background: 'rgba(241, 245, 249, 0.5)' }}>
                        <h3 style={{ fontWeight: '600' }}>Waiting List ({queue.filter(p => p.status === 'PENDING').length})</h3>
                    </div>
                    <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                        {queue.filter(p => p.status === 'PENDING' || p.status === 'SKIPPED').map(p => (
                            <div key={p.id} style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: p.status === 'SKIPPED' ? 0.6 : 1, background: p.status === 'PENDING' ? 'white' : 'rgba(0,0,0,0.02)' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{p.token}</span>
                                        {p.type === 'Emergency' && <AlertCircle size={14} color="var(--danger)" />}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: '500' }}>{p.patient}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        title="Start"
                                        onClick={() => handleStart(p)}
                                        style={{ padding: '0.5rem', borderRadius: '50%', border: 'none', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', cursor: 'pointer' }}
                                    >
                                        <Play size={16} />
                                    </button>
                                    <button
                                        title="Skip"
                                        onClick={() => handleStatusUpdate(p.id, 'SKIPPED')}
                                        style={{ padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer', color: 'var(--text-muted)' }}
                                    >
                                        <SkipForward size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {queue.length === 0 && !loading && (
                            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                No patients in queue.
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LiveQueue;

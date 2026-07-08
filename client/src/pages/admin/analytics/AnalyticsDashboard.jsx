
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart2, Clock, Users, Activity, Send, CheckCircle, AlertTriangle } from 'lucide-react';

const AnalyticsDashboard = () => {
    const navigate = useNavigate();
    const [reportStatus, setReportStatus] = useState(null); // null, sending, sent

    // Mock Data for Charts
    const waitTimeData = [
        { dept: 'General', time: 15, color: '#10b981' }, // Green
        { dept: 'Cardio', time: 45, color: '#f59e0b' },  // Yellow
        { dept: 'Neuro', time: 60, color: '#ef4444' },   // Red
        { dept: 'Ortho', time: 30, color: '#3b82f6' },   // Blue
    ];

    const peakHoursData = [
        { hour: '8 AM', value: 30 },
        { hour: '10 AM', value: 90 }, // Peak
        { hour: '12 PM', value: 65 },
        { hour: '2 PM', value: 40 },
        { hour: '4 PM', value: 20 },
    ];

    const handleAutoSend = () => {
        setReportStatus('sending');
        // Simulate API call
        setTimeout(() => {
            setReportStatus('sent');
            setTimeout(() => setReportStatus(null), 3000);
        }, 2000);
    };

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
            <button
                onClick={() => navigate(-1)}
                style={{ marginBottom: '2rem', border: 'none', background: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '1rem' }}
            >
                <ArrowLeft size={20} /> Back to Dashboard
            </button>

            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-1px' }}>Hospital Analytics</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Operational Metrics & Insights</p>
                </div>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(2, 132, 199, 0.3)' }}>
                    <BarChart2 size={30} color="white" />
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>

                {/* Wait Time Chart */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={20} color="var(--primary)" /> Average Wait Time (mins)
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {waitTimeData.map((item, i) => (
                            <div key={i}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                                    <span>{item.dept}</span>
                                    <span style={{ fontWeight: 'bold' }}>{item.time} min</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.05)', borderRadius: '4px' }}>
                                    <div style={{ width: `${(item.time / 60) * 100}%`, height: '100%', background: item.color, borderRadius: '4px', transition: 'width 1s ease-in-out' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Peak Hours Chart */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity size={20} color="var(--primary)" /> Peak Traffic Hours
                    </h2>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '200px', paddingBottom: '1rem' }}>
                        {peakHoursData.map((item, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{ width: '40px', height: `${item.value}%`, background: item.value > 80 ? 'var(--danger)' : 'var(--primary)', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.hour}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Auto-Report Trigger */}
                <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Send size={20} color="var(--primary)" /> Automated Report Delivery
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
                        Dispatch accumulated lab reports to patient portals based on UIDs. This action is irreversible.
                    </p>

                    {reportStatus === 'sent' ? (
                        <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                            <CheckCircle size={20} /> Reports Dispatched Successfully!
                        </div>
                    ) : (
                        <button
                            onClick={handleAutoSend}
                            disabled={reportStatus === 'sending'}
                            className="btn-primary"
                            style={{
                                padding: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '1rem',
                                fontSize: '1rem',
                                opacity: reportStatus === 'sending' ? 0.7 : 1
                            }}
                        >
                            {reportStatus === 'sending' ? 'Processing...' : 'Run Auto-Send Batch'}
                            {!reportStatus && <Send size={18} />}
                        </button>
                    )}

                    <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: 'var(--radius)', display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--warning-dark)' }}>
                        <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>System will match 12 pending reports to validated Patient UIDs.</span>
                    </div>
                </div>
            </div>

            {/* No Show Stats */}
            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={20} color="var(--primary)" /> Appointment Adherence
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div style={{ padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--success)' }}>92%</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Online Check-in Rate</p>
                    </div>
                    <div style={{ padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--warning)' }}>78%</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Walk-in Adherence</p>
                    </div>
                    <div style={{ padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--danger)' }}>15%</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Overall No-Show</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AnalyticsDashboard;

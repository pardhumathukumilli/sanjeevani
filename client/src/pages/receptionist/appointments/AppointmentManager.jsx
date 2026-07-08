
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, FileText, Filter, MoreHorizontal, Edit, Trash2, CheckCircle } from 'lucide-react';

const AppointmentManager = () => {
    const navigate = useNavigate();

    // Mock Data
    const [appointments, setAppointments] = useState([
        { id: '101', patient: 'Alice Smith', doctor: 'Dr. House', date: '2023-10-24', time: '10:00 AM', status: 'Confirmed', type: 'Normal' },
        { id: '102', patient: 'Bob Jones', doctor: 'Dr. Styles', date: '2023-10-24', time: '10:30 AM', status: 'Pending', type: 'Follow-up' },
        { id: '103', patient: 'Charlie Day', doctor: 'Dr. Strange', date: '2023-10-24', time: '11:00 AM', status: 'Cancelled', type: 'Normal' },
        { id: '104', patient: 'Diana Prince', doctor: 'Dr. House', date: '2023-10-25', time: '09:00 AM', status: 'Confirmed', type: 'Emergency' },
    ]);

    const [filter, setFilter] = useState('All');

    const handleStatusChange = (id, newStatus) => {
        setAppointments(appointments.map(app => app.id === id ? { ...app, status: newStatus } : app));
    };

    const confirmCancel = (id) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            handleStatusChange(id, 'Cancelled');
        }
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate('/receptionist/dashboard')} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Appointment Management</h1>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={18} /> Book New Appointment
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>

                {/* Filters */}
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '1rem', alignItems: 'center', background: 'rgba(241, 245, 249, 0.5)' }}>
                    <Filter size={18} color="var(--text-muted)" />
                    {['All', 'Confirmed', 'Pending', 'Cancelled'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '1rem',
                                border: 'none',
                                background: filter === status ? 'var(--primary)' : 'transparent',
                                color: filter === status ? 'white' : 'var(--text-muted)',
                                cursor: 'pointer',
                                fontSize: '0.875rem'
                            }}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(241, 245, 249, 0.5)', borderBottom: '1px solid var(--border)' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Patient</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Doctor</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Date & Time</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Type</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'right', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.filter(a => filter === 'All' || a.status === filter).map(appt => (
                            <tr key={appt.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>
                                    {appt.patient}
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: #{appt.id}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>{appt.doctor}</td>
                                <td style={{ padding: '1rem' }}>
                                    <div>{appt.date}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{appt.time}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.75rem',
                                        background: appt.type === 'Emergency' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(241, 245, 249, 0.5)',
                                        color: appt.type === 'Emergency' ? 'var(--danger)' : 'var(--text-main)'
                                    }}>
                                        {appt.type}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '500',
                                        background: appt.status === 'Confirmed' ? 'rgba(16, 185, 129, 0.1)' : appt.status === 'Cancelled' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                        color: appt.status === 'Confirmed' ? 'var(--success)' : appt.status === 'Cancelled' ? 'var(--danger)' : 'var(--warning)'
                                    }}>
                                        {appt.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                        {appt.status !== 'Confirmed' && (
                                            <button onClick={() => handleStatusChange(appt.id, 'Confirmed')} title="Confirm" style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'transparent', cursor: 'pointer', color: 'var(--success)' }}>
                                                <CheckCircle size={16} />
                                            </button>
                                        )}
                                        <button title="Edit" style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'transparent', cursor: 'pointer', color: 'var(--primary)' }}>
                                            <Edit size={16} />
                                        </button>
                                        {appt.status !== 'Cancelled' && (
                                            <button onClick={() => confirmCancel(appt.id)} title="Cancel" style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'transparent', cursor: 'pointer', color: 'var(--danger)' }}>
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AppointmentManager;

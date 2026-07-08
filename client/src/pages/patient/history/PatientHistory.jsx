
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, FileText, CheckCircle, AlertCircle, Download, ChevronRight } from 'lucide-react';
import { downloadReport } from '../../../services/mockDownload';

const PatientHistory = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('upcoming'); // upcoming, past
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    // Mock Data
    const upcomingAppointments = [
        { id: 101, doctor: 'Dr. House', department: 'Diagnostic Medicine', date: '2023-11-15', time: '10:00 AM', status: 'Confirmed', type: 'Normal' },
        { id: 102, doctor: 'Dr. Strange', department: 'Neurology', date: '2023-11-20', time: '02:00 PM', status: 'Pending', type: 'Follow-up' },
    ];

    const pastAppointments = [
        { id: 55, doctor: 'Dr. Who', department: 'General', date: '2023-10-01', time: '09:00 AM', status: 'Completed', type: 'Normal', prescription: 'View', report: 'Blood Test.pdf' },
        { id: 22, doctor: 'Emergency Staff', department: 'ER', date: '2023-09-15', time: '11:30 PM', status: 'Completed', type: 'Emergency', prescription: 'View', report: 'X-Ray.pdf' },
    ];

    return (
        <div className="layout-container">
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>Medical History</h1>

            <div className="glass-panel" style={{ padding: '2rem' }}>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
                    <button
                        onClick={() => setActiveTab('upcoming')}
                        style={{ padding: '1rem 0', border: 'none', background: 'transparent', borderBottom: activeTab === 'upcoming' ? '2px solid var(--primary)' : 'none', color: activeTab === 'upcoming' ? 'var(--primary)' : 'var(--text-muted)', fontWeight: '600', cursor: 'pointer' }}
                    >
                        Upcoming Appointments
                    </button>
                    <button
                        onClick={() => setActiveTab('past')}
                        style={{ padding: '1rem 0', border: 'none', background: 'transparent', borderBottom: activeTab === 'past' ? '2px solid var(--primary)' : 'none', color: activeTab === 'past' ? 'var(--primary)' : 'var(--text-muted)', fontWeight: '600', cursor: 'pointer' }}
                    >
                        Medical Records & Reports
                    </button>
                </div>

                {/* Upcoming View */}
                {activeTab === 'upcoming' && (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {upcomingAppointments.map(appt => (
                            <div key={appt.id} style={{ padding: '1.5rem', background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '1rem', background: appt.type === 'Normal' ? 'rgba(79, 70, 229, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: appt.type === 'Normal' ? 'var(--primary)' : 'var(--success)' }}>{appt.type}</span>
                                        <h3 style={{ fontWeight: '600' }}>{appt.doctor}</h3>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{appt.department}</p>
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--text-main)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={14} /> {appt.date}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {appt.time}</span>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: appt.status === 'Confirmed' ? 'var(--success)' : 'var(--text-muted)' }}>
                                        {appt.status === 'Confirmed' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                                        <span style={{ fontWeight: '500' }}>{appt.status}</span>
                                    </div>
                                    <button
                                        className="btn-primary"
                                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                                        onClick={() => setSelectedAppointment(appt)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Past View */}
                {activeTab === 'past' && (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {pastAppointments.map(appt => (
                            <div key={appt.id} style={{ padding: '1.5rem', background: 'rgba(241, 245, 249, 0.5)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '1rem', background: appt.type === 'Emergency' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(79, 70, 229, 0.1)', color: appt.type === 'Emergency' ? 'var(--danger)' : 'var(--primary)' }}>{appt.type}</span>
                                            <h3 style={{ fontWeight: '600' }}>{appt.doctor}</h3>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                            <span>{appt.department}</span>
                                            <span>•</span>
                                            <span>{appt.date}</span>
                                        </div>
                                    </div>
                                    <span style={{ padding: '0.25rem 0.75rem', background: '#e2e8f0', borderRadius: '1rem', fontSize: '0.75rem', height: 'fit-content' }}>Completed</span>
                                </div>

                                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '1rem' }}>
                                    <button onClick={() => setSelectedAppointment(appt)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'white', cursor: 'pointer', fontSize: '0.875rem' }}>
                                        <FileText size={16} /> View Details
                                    </button>
                                    <button onClick={() => downloadReport(appt.report)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'white', cursor: 'pointer', fontSize: '0.875rem' }}>
                                        <Download size={16} /> Lab Reports ({appt.report.split('.')[0]})
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}


                {/* View Details Modal */}
                {selectedAppointment && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
                    }}>
                        <div style={{
                            background: 'white', padding: '2rem', borderRadius: '1rem', width: '90%', maxWidth: '500px',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Appointment Details</h3>
                                <button onClick={() => setSelectedAppointment(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}>&times;</button>
                            </div>

                            <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Doctor</p>
                                    <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>{selectedAppointment.doctor}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Department</p>
                                    <p>{selectedAppointment.department}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '2rem' }}>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Date</p>
                                        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} /> {selectedAppointment.date}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Time</p>
                                        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> {selectedAppointment.time}</p>
                                    </div>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Status</p>
                                    <p style={{
                                        display: 'inline-block',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.875rem',
                                        background: selectedAppointment.status === 'Confirmed' ? 'rgba(16, 185, 129, 0.1)' : selectedAppointment.status === 'Pending' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                                        color: selectedAppointment.status === 'Confirmed' ? 'var(--success)' : selectedAppointment.status === 'Pending' ? 'var(--warning)' : 'var(--primary)'
                                    }}>
                                        {selectedAppointment.status}
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                <button
                                    onClick={() => setSelectedAppointment(null)}
                                    style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--border)', borderRadius: '0.5rem', background: 'white', cursor: 'pointer' }}
                                >
                                    Close
                                </button>
                                {selectedAppointment.report && (
                                    <button
                                        onClick={() => downloadReport(selectedAppointment.report, `Report: ${selectedAppointment.type}`, `Report for ${selectedAppointment.doctor} appointment.\nDepartment: ${selectedAppointment.department}`)}
                                        className="btn-primary"
                                        style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                    >
                                        <Download size={18} /> Download Report
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default PatientHistory;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, Clock, UserPlus, Search, Phone, LogOut, Grid, List, Activity, Power } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/full_logo_big.png';

const ReceptionistDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Mock Stats
    const stats = [
        { label: 'Appointments Today', value: '42', icon: <Calendar size={24} />, color: 'var(--primary)', bg: 'rgba(79, 70, 229, 0.1)' },
        { label: 'Doctors Available', value: '8/12', icon: <Users size={24} />, color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' },
        { label: 'New Patients', value: '15', icon: <UserPlus size={24} />, color: 'var(--secondary)', bg: 'rgba(236, 72, 153, 0.1)' },
    ];

    // Mock Doctors Status - Initial Data
    const initialDoctors = [
        { id: 101, name: 'Dr. House', dept: 'Diagnostic Medicine', status: 'Available', cabin: '101' },
        { id: 102, name: 'Dr. Strange', dept: 'Neurology', status: 'In Surgery', cabin: '204' },
        { id: 103, name: 'Dr. Who', dept: 'General Practice', status: 'Available', cabin: '305' },
        { id: 104, name: 'Dr. Watson', dept: 'Cardiology', status: 'Available', cabin: '102' },
        { id: 105, name: 'Dr. Bones', dept: 'Orthopedics', status: 'On Break', cabin: '401' },
    ];

    // State for Doctors with Persistence
    const [doctors, setDoctors] = useState(() => {
        const saved = localStorage.getItem('hospital_doctors_status');
        return saved ? JSON.parse(saved) : initialDoctors;
    });

    useEffect(() => {
        localStorage.setItem('hospital_doctors_status', JSON.stringify(doctors));
    }, [doctors]);

    // Function to toggle status (Kill-Switch)
    const updateDoctorStatus = (id, newStatus) => {
        setDoctors(prev => prev.map(doc =>
            doc.id === id ? { ...doc, status: newStatus } : doc
        ));
    };

    // Search State
    const [searchTerm, setSearchTerm] = useState('');

    // Appointments/Patients List State (Initialized from LocalStorage or Mock)
    const [patientList, setPatientList] = useState(() => {
        const saved = localStorage.getItem('reception_patients');
        return saved ? JSON.parse(saved) : [
            { id: 1, token: 'A-01', name: 'Alice Smith', doctor: 'Dr. House', time: '10:00 AM', status: 'Pending' },
            { id: 2, token: 'A-02', name: 'Bob Jones', doctor: 'Dr. Strange', time: '10:30 AM', status: 'Checked In' },
            { id: 3, token: 'A-03', name: 'Charlie Day', doctor: 'Dr. Who', time: '11:00 AM', status: 'Pending' }
        ];
    });

    const handleSearch = (e) => setSearchTerm(e.target.value.toLowerCase());

    const toggleCheckIn = (id) => {
        const updatedList = patientList.map(p =>
            p.id === id ? { ...p, status: p.status === 'Checked In' ? 'Checked Out' : 'Checked In' } : p
        );
        setPatientList(updatedList);
        localStorage.setItem('reception_patients', JSON.stringify(updatedList));
    };

    const filteredPatients = patientList.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.token.toLowerCase().includes(searchTerm) ||
        p.doctor.toLowerCase().includes(searchTerm)
    );

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={logo} alt="Sanjeevani Symbol" style={{ height: '180px', objectFit: 'contain' }} />
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>Front Desk • {user?.name || 'Receptionist'}</p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search Patient / Doctor..."
                            className="input-field"
                            style={{ paddingLeft: '2.5rem', width: '300px' }}
                            onChange={handleSearch}
                            value={searchTerm}
                        />
                    </div>
                    <button onClick={logout} className="btn-primary" style={{ backgroundColor: 'var(--text-muted)', padding: '0.75rem' }}>
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            {/* Quick Stats */}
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

                {/* Main Action Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Quick Actions */}
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Quick Actions</h2>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => navigate('/receptionist/appointments')}
                                className="btn-primary"
                                style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1.5rem', fontSize: '1.1rem' }}
                            >
                                <Calendar size={24} /> Appointment Management
                            </button>
                            <button
                                onClick={() => navigate('/receptionist/patients')}
                                className="btn-primary"
                                style={{ flex: 1, minWidth: '200px', background: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1.5rem', fontSize: '1.1rem' }}
                            >
                                <UserPlus size={24} /> New Patient Registration
                            </button>
                        </div>
                    </div>

                    {/* Upcoming Appointments Preview */}
                    <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Recent Bookings</h2>
                            <button onClick={() => navigate('/receptionist/appointments')} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>View All</button>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                <tr>
                                    <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Token</th>
                                    <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Patient</th>
                                    <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Doctor</th>
                                    <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Time</th>
                                    <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Activity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPatients.length > 0 ? filteredPatients.map((p, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{p.token}</td>
                                        <td style={{ padding: '1rem' }}>{p.name}</td>
                                        <td style={{ padding: '1rem' }}>{p.doctor}</td>
                                        <td style={{ padding: '1rem' }}>{p.time}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <button
                                                onClick={() => toggleCheckIn(p.id)}
                                                style={{
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '1rem',
                                                    border: '1px solid var(--border)',
                                                    background: p.status === 'Checked In' ? 'var(--success)' : 'white',
                                                    color: p.status === 'Checked In' ? 'white' : 'var(--text-main)',
                                                    cursor: 'pointer',
                                                    fontSize: '0.8rem',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                {p.status === 'Checked In' ? 'Checked In' : p.status === 'Checked Out' ? 'Checked Out' : 'Check In'}
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            No patients found matching "{searchTerm}"
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar: Doctor Status (Kill-Switch) */}
                <aside className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Doctor Status</h2>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manage real-time availability</p>
                    </div>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {doctors.map(doc => (
                            <div key={doc.id} style={{ padding: '1rem', background: 'var(--surface)', borderRadius: 'var(--radius)', borderLeft: doc.status === 'Available' ? '4px solid var(--success)' : doc.status === 'In Surgery' ? '4px solid var(--danger)' : '4px solid var(--warning)', border: '1px solid var(--border)', borderLeftWidth: '4px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                    <h4 style={{ fontWeight: '600' }}>{doc.name}</h4>
                                    <Activity size={16} color={doc.status === 'Available' ? 'var(--success)' : doc.status === 'In Surgery' ? 'var(--danger)' : 'var(--warning)'} />
                                </div>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{doc.dept} • Cabin {doc.cabin}</p>

                                {/* Status Toggle Actions */}
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    <button
                                        onClick={() => updateDoctorStatus(doc.id, 'Available')}
                                        style={{ flex: 1, padding: '0.25rem', fontSize: '0.75rem', borderRadius: '4px', border: 'none', background: doc.status === 'Available' ? 'var(--success)' : '#e5e7eb', color: doc.status === 'Available' ? 'white' : 'var(--text-muted)', cursor: 'pointer' }}
                                    >
                                        Active
                                    </button>
                                    <button
                                        onClick={() => updateDoctorStatus(doc.id, 'In Surgery')}
                                        style={{ flex: 1, padding: '0.25rem', fontSize: '0.75rem', borderRadius: '4px', border: 'none', background: doc.status === 'In Surgery' ? 'var(--danger)' : '#e5e7eb', color: doc.status === 'In Surgery' ? 'white' : 'var(--text-muted)', cursor: 'pointer' }}
                                    >
                                        Surgery
                                    </button>
                                    <button
                                        onClick={() => updateDoctorStatus(doc.id, 'On Break')}
                                        style={{ flex: 1, padding: '0.25rem', fontSize: '0.75rem', borderRadius: '4px', border: 'none', background: doc.status === 'On Break' ? 'var(--warning)' : '#e5e7eb', color: doc.status === 'On Break' ? 'white' : 'var(--text-muted)', cursor: 'pointer' }}
                                    >
                                        Away
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

            </div>
        </div>
    );
};

export default ReceptionistDashboard;

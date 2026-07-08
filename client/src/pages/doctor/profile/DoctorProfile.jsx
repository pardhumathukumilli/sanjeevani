
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Clock, DollarSign, Save, LogOut, FileText, Award } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const DoctorProfile = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    // Mock Profile Data
    const [profile, setProfile] = useState({
        name: user?.name || 'Dr. Gregory House',
        email: user?.email || 'house@hospital.com',
        phone: '9876543210',
        specialization: 'Diagnostic Medicine',
        qualification: 'MD, Johns Hopkins',
        license: 'MED-123456',
        experience: '15 Years',
        fee: '50',
        availability: {
            start: '09:00',
            end: '17:00'
        }
    });

    const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

    const handleSave = () => {
        alert('Profile saved successfully!');
    };

    const handlePasswordChange = (e) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            alert('Passwords do not match');
            return;
        }
        alert('Password updated successfully');
        setPasswords({ current: '', new: '', confirm: '' });
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate('/doctor/dashboard')} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>Profile & Settings</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>

                {/* Sidebar Navigation */}
                <div className="glass-panel" style={{ padding: '1rem', height: 'fit-content' }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem', padding: '1rem' }}>
                        <div style={{ width: '80px', height: '80px', background: '#e2e8f0', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={40} color="var(--text-muted)" />
                        </div>
                        <h3 style={{ fontWeight: '600' }}>{profile.name}</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{profile.specialization}</p>
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button
                            onClick={() => setActiveTab('profile')}
                            style={{ padding: '0.75rem', textAlign: 'left', background: activeTab === 'profile' ? 'var(--primary)' : 'transparent', color: activeTab === 'profile' ? 'white' : 'var(--text-main)', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <User size={18} /> My Profile
                        </button>
                        <button
                            onClick={() => setActiveTab('clinic')}
                            style={{ padding: '0.75rem', textAlign: 'left', background: activeTab === 'clinic' ? 'var(--primary)' : 'transparent', color: activeTab === 'clinic' ? 'white' : 'var(--text-main)', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Clock size={18} /> Consulting & Fees
                        </button>
                        <button
                            onClick={() => setActiveTab('security')}
                            style={{ padding: '0.75rem', textAlign: 'left', background: activeTab === 'security' ? 'var(--primary)' : 'transparent', color: activeTab === 'security' ? 'white' : 'var(--text-main)', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Lock size={18} /> Security
                        </button>
                        <button
                            onClick={() => { logout(); navigate('/login'); }}
                            style={{ padding: '0.75rem', textAlign: 'left', background: 'transparent', color: 'var(--danger)', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}
                        >
                            <LogOut size={18} /> Logout
                        </button>
                    </nav>
                </div>

                {/* Main Content Area */}
                <div className="glass-panel" style={{ padding: '2rem' }}>

                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Personal & Professional Details</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                                    <input type="text" className="input-field" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                                    <input type="email" className="input-field" value={profile.email} disabled />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone</label>
                                    <input type="tel" className="input-field" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Specialization</label>
                                    <input type="text" className="input-field" value={profile.specialization} onChange={(e) => setProfile({ ...profile, specialization: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Qualification</label>
                                    <input type="text" className="input-field" value={profile.qualification} onChange={(e) => setProfile({ ...profile, qualification: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>License Number</label>
                                    <input type="text" className="input-field" value={profile.license} onChange={(e) => setProfile({ ...profile, license: e.target.value })} />
                                </div>
                            </div>
                            <button className="btn-primary" style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleSave}>
                                <Save size={18} /> Save Changes
                            </button>
                        </div>
                    )}

                    {/* Clinic Tab */}
                    {activeTab === 'clinic' && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Consulting Settings</h2>
                            <div style={{ maxWidth: '400px' }}>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Consultation Fee ($)</label>
                                    <div style={{ position: 'relative' }}>
                                        <DollarSign size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                        <input type="number" className="input-field" style={{ paddingLeft: '2.5rem' }} value={profile.fee} onChange={(e) => setProfile({ ...profile, fee: e.target.value })} />
                                    </div>
                                </div>

                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Availability Schedule</h3>
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Start Time</label>
                                        <input type="time" className="input-field" value={profile.availability.start} onChange={(e) => setProfile({ ...profile, availability: { ...profile.availability, start: e.target.value } })} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>End Time</label>
                                        <input type="time" className="input-field" value={profile.availability.end} onChange={(e) => setProfile({ ...profile, availability: { ...profile.availability, end: e.target.value } })} />
                                    </div>
                                </div>
                            </div>
                            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handleSave}>
                                <Save size={18} /> Update Settings
                            </button>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Change Password</h2>
                            <form onSubmit={handlePasswordChange} style={{ maxWidth: '400px', display: 'grid', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Current Password</label>
                                    <input type="password" className="input-field" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>New Password</label>
                                    <input type="password" className="input-field" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Confirm Password</label>
                                    <input type="password" className="input-field" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} required />
                                </div>
                                <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>Update Password</button>
                            </form>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default DoctorProfile;

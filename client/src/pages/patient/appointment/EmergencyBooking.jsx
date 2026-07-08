
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, User, Shield, Camera, ChevronRight, ArrowLeft, Phone, CreditCard, Activity } from 'lucide-react';
import api from '../../../services/api';

const EmergencyBooking = () => {
    const navigate = useNavigate();
    const [bookingType, setBookingType] = useState('relational'); // relational, non-relational

    // Form States
    const [formData, setFormData] = useState({
        patientName: '',
        age: '',
        gender: 'MALE',
        incidentDescription: '',
        patientCondition: '',
        patientPhone: '',
        aadhaar: '',
        relativeName: '',
        relationToPatient: '',
        relativeMobile: '',
        relativeAddress: ''
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                type: 'EMERGENCY',
                bookingType, // relational, non-relational
                patientName: formData.patientName,
                age: formData.age,
                gender: formData.gender,
                reason: formData.incidentDescription, // Mapping incident to reason
                // Other fields can be stored in description or a separate json field if schema supported, 
                // for now we map essential fields to the Appointment model.
                // Note: Emergency might not have a logged-in patient profile if done by Good Samaritan.
                // But for now, we assume logged-in user context or we need a guest access strategy.
                // Assuming logged in for this prototype step as per AuthContext usage elsewhere.
                date: new Date().toISOString().split('T')[0], // Today
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) // Now
            };

            // If we are strictly using the schema which requires patientId (profile), 
            // we rely on the controller to use req.user.id.
            // If Good Samaritan (guest), this needs a different route or relaxed schema.
            // For this task, we assume the user is logged in (e.g. a registered user helping someone).

            await api.post('/appointments', payload);

            alert('Emergency Booking Submitted. Proceeding to Priority Payment...');
            navigate('/patient/payments');
        } catch (err) {
            console.error("Emergency booking failed", err);
            alert("Failed to book emergency appointment. Please try again.");
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <button
                onClick={() => navigate(-1)}
                style={{
                    marginBottom: '1.5rem',
                    border: 'none',
                    background: 'none',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
            >
                <ArrowLeft size={20} /> Back to Dashboard
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '50%', color: 'var(--danger)', boxShadow: '0 0 15px rgba(239, 68, 68, 0.4)' }}>
                        <AlertTriangle size={40} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--danger)', letterSpacing: '-0.5px' }}>Emergency Booking</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Priority Critical Care Admission</p>
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '3rem', border: '1px solid rgba(239, 68, 68, 0.3)', position: 'relative', overflow: 'hidden' }}>
                {/* Background Pulse Effect */}
                <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle, rgba(239,68,68,0.05) 0%, transparent 50%)', zIndex: 0, animation: 'pulse 3s infinite' }}></div>
                <style>{`@keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }`}</style>

                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                        <p style={{ marginBottom: '1rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Who is booking this?</p>
                        <div style={{ display: 'inline-flex', gap: '1rem', background: 'rgba(239, 68, 68, 0.05)', padding: '0.5rem', borderRadius: '50px', border: '1px solid var(--border)' }}>
                            <button
                                onClick={() => setBookingType('relational')}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '50px',
                                    border: 'none',
                                    background: bookingType === 'relational' ? 'var(--danger)' : 'transparent',
                                    color: 'white',
                                    fontWeight: bookingType === 'relational' ? 'bold' : 'normal',
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    cursor: 'pointer', transition: 'all 0.3s'
                                }}
                            >
                                <User size={18} /> Relative / Known
                            </button>
                            <button
                                className="disabled" // Just visual for now or same form
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '50px',
                                    border: 'none',
                                    background: bookingType === 'non-relational' ? 'var(--danger)' : 'transparent',
                                    color: bookingType === 'non-relational' ? 'white' : 'var(--text-muted)',
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    cursor: 'pointer', transition: 'all 0.3s'
                                }}
                                onClick={() => setBookingType('non-relational')}
                            >
                                <Shield size={18} /> Good Samaritan
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>

                        {/* Patient Details Section - Only for Relational Booking */}
                        {bookingType === 'relational' && (
                            <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Activity size={20} color="var(--danger)" /> Patient Vitals & Details
                                </h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Patient Name</label>
                                        <input type="text" name="patientName" className="input-field" placeholder="Full Name" value={formData.patientName} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Age</label>
                                        <input type="number" name="age" className="input-field" placeholder="Age" value={formData.age} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Gender</label>
                                        <select name="gender" className="input-field" value={formData.gender} onChange={handleInputChange} style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }}>
                                            <option value="MALE">Male</option>
                                            <option value="FEMALE">Female</option>
                                            <option value="OTHER">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div style={{ marginTop: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Incident Description (Critical)</label>
                                    <textarea name="incidentDescription" className="input-field" rows="2" placeholder="Describe current condition..." value={formData.incidentDescription} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--danger)' }}></textarea>
                                </div>

                                <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Patient Phone (Optional)</label>
                                        <input type="tel" name="patientPhone" className="input-field" value={formData.patientPhone} onChange={handleInputChange} style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Aadhaar Number (Optional)</label>
                                        <input type="text" name="aadhaar" className="input-field" value={formData.aadhaar} onChange={handleInputChange} style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Good Samaritan Booking - Citizen Details */}
                        {bookingType === 'non-relational' && (
                            <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Shield size={20} color="var(--success)" /> Good Samaritan (Citizen) Details
                                </h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                    Thank you for helping! We just need your basic details for the record. Patient details are optional if unknown.
                                </p>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Your Name</label>
                                        <input type="text" name="relativeName" className="input-field" placeholder="Citizen Name" value={formData.relativeName} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Mobile Number</label>
                                        <input type="tel" name="relativeMobile" className="input-field" placeholder="Contact" value={formData.relativeMobile} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Location/Address</label>
                                        <input type="text" name="relativeAddress" className="input-field" placeholder="Where did this happen?" value={formData.relativeAddress} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                </div>

                                <div style={{ marginTop: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Incident Description (Required)</label>
                                    <textarea name="incidentDescription" className="input-field" rows="2" placeholder="Briefly describe what happened..." value={formData.incidentDescription} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--danger)' }}></textarea>
                                </div>
                            </div>
                        )}

                        {/* Relational Details Section */}
                        {bookingType === 'relational' && (
                            <div style={{ padding: '2rem', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <User size={20} color="var(--primary)" /> Guardian Details
                                </h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Guardian Name</label>
                                        <input type="text" name="relativeName" className="input-field" value={formData.relativeName} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Relation to Patient</label>
                                        <input type="text" name="relationToPatient" className="input-field" placeholder="e.g. Spouse" value={formData.relationToPatient} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Emergency Contact</label>
                                        <input type="tel" name="relativeMobile" className="input-field" value={formData.relativeMobile} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                                    </div>
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn-primary"
                            style={{
                                marginTop: '1rem',
                                backgroundColor: 'var(--danger)', // Keep Red for Emergency
                                color: 'white',
                                padding: '1.25rem',
                                fontSize: '1.25rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
                                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
                            }}
                        >
                            <AlertTriangle size={24} /> Confirm Emergency & Pay Advance
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EmergencyBooking;

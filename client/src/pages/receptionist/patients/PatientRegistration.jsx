
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, Mail, MapPin, Calendar, Save, AlertCircle } from 'lucide-react';

const PatientRegistration = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        age: '',
        gender: 'Male',
        phone: '',
        email: '',
        address: '',
        bloodGroup: '',
        emergencyContact: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Registering Patient:', formData);

        // Emulate DB save via LocalStorage for Dashboard visibility
        const saved = localStorage.getItem('reception_patients');
        const list = saved ? JSON.parse(saved) : [
            { id: 1, token: 'A-01', name: 'Alice Smith', doctor: 'Dr. House', time: '10:00 AM', status: 'Pending' },
            { id: 2, token: 'A-02', name: 'Bob Jones', doctor: 'Dr. Strange', time: '10:30 AM', status: 'Checked In' },
            { id: 3, token: 'A-03', name: 'Charlie Day', doctor: 'Dr. Who', time: '11:00 AM', status: 'Pending' }
        ];

        const newPatient = {
            id: Date.now(),
            token: 'A-0' + (list.length + 1),
            name: `${formData.firstName} ${formData.lastName}`,
            doctor: 'Dr. House', // Default assign
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'Pending'
        };

        list.push(newPatient);
        localStorage.setItem('reception_patients', JSON.stringify(list));

        alert('Patient Registered Successfully! ID: PT-' + Math.floor(1000 + Math.random() * 9000));
        navigate('/receptionist/dashboard');
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate('/receptionist/dashboard')} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>New Patient Registration</h1>

            <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>

                    {/* Personal Details */}
                    <section>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={18} color="var(--primary)" /> Personal Details
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>First Name</label>
                                <input type="text" name="firstName" className="input-field" required onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Last Name</label>
                                <input type="text" name="lastName" className="input-field" required onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Age</label>
                                <input type="number" name="age" className="input-field" required onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Gender</label>
                                <select name="gender" className="input-field" onChange={handleChange}>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Blood Group</label>
                                <select name="bloodGroup" className="input-field" onChange={handleChange}>
                                    <option value="">Select...</option>
                                    <option>A+</option>
                                    <option>A-</option>
                                    <option>B+</option>
                                    <option>B-</option>
                                    <option>O+</option>
                                    <option>O-</option>
                                    <option>AB+</option>
                                    <option>AB-</option>
                                </select>
                            </div>
                        </div>
                    </section>

                    <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />

                    {/* Contact Details */}
                    <section>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Phone size={18} color="var(--primary)" /> Contact Information
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number</label>
                                <input type="tel" name="phone" className="input-field" required onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                                <input type="email" name="email" className="input-field" onChange={handleChange} />
                            </div>
                        </div>
                        <div style={{ marginTop: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Address</label>
                            <textarea name="address" className="input-field" rows="3" onChange={handleChange}></textarea>
                        </div>
                    </section>

                    <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                        <Save size={18} /> Register Patient
                    </button>

                </form>
            </div>
        </div>
    );
};

export default PatientRegistration;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Users, Calendar, Clock, FileText, Search, ChevronRight, ArrowLeft, MapPin, Stethoscope, Activity, AlertCircle, Info } from 'lucide-react';
import api from '../../../services/api';

const BookAppointment = () => {
    const navigate = useNavigate();
    const [bookingType, setBookingType] = useState('personal'); // personal, relative
    const [visitType, setVisitType] = useState('normal'); // normal, follow-up
    const [hospital, setHospital] = useState('');

    // Form States
    const [formData, setFormData] = useState({
        fullName: '',
        age: '',
        gender: 'MALE',
        contactNumber: '',
        department: '',
        doctor: '',
        date: '',
        reasonForVisit: '', // New Field
        symptoms: '',
        previousApptId: ''
    });

    const [doctors, setDoctors] = useState([]);
    const [queueStatus, setQueueStatus] = useState(null); // To store token info

    // Smart Data: Reasons mapping to Departments
    const symptomMap = {
        'Chest Pain': 'Cardiology',
        'Headache / Migraine': 'Neurology',
        'Fever / Flu': 'General',
        'Bone Fracture / Joint Pain': 'Orthopedics',
        'Skin Rash / Allergy': 'Dermatology',
        'Eye Trouble': 'Ophthalmology',
        'Stomach Ache': 'Gastroenterology',
        'Routine Checkup': 'General'
    };

    // Expanded Doctor Data - Synced with Reception
    // We read from localStorage to respect the "Kill-Switch"
    const [allDoctors, setAllDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = () => {
            const savedStatus = localStorage.getItem('hospital_doctors_status');
            if (savedStatus) {
                const parsed = JSON.parse(savedStatus);
                // Map status to boolean for easier logic
                setAllDoctors(parsed.map(d => ({
                    ...d,
                    isAvailable: d.status === 'Available',
                    department: d.dept // Ensure field name matches (dept vs department)
                })));
            } else {
                // Initial Default
                setAllDoctors([
                    { id: 101, name: 'Dr. House', department: 'Diagnostic Medicine', isAvailable: true },
                    { id: 102, name: 'Dr. Strange', department: 'Neurology', isAvailable: true },
                    { id: 103, name: 'Dr. Who', department: 'General Practice', isAvailable: true },
                    { id: 104, name: 'Dr. Watson', department: 'Cardiology', isAvailable: true },
                    { id: 105, name: 'Dr. Bones', department: 'Orthopedics', isAvailable: false },
                    { id: 106, name: 'Dr. Pimple Popper', department: 'Dermatology', isAvailable: true },
                    { id: 107, name: 'Dr. Oz', department: 'Cardiology', isAvailable: true },
                ]);
            }
        };

        // Poll or just load once? Load once is fine for now, or on focus.
        fetchDoctors();
        // window.addEventListener('storage', fetchDoctors); // Could enable real-time across tabs
    }, []);

    useEffect(() => {
        // Initial Mock Date
        const today = new Date().toISOString().split('T')[0];
        setFormData(prev => ({ ...prev, date: today }));
    }, []);

    // Effect: Smart Department Selection
    useEffect(() => {
        if (formData.reasonForVisit && symptomMap[formData.reasonForVisit]) {
            const suggestedDept = symptomMap[formData.reasonForVisit];
            setFormData(prev => ({ ...prev, department: suggestedDept, doctor: '' }));
        }
    }, [formData.reasonForVisit]);

    // Effect: Filter Doctors based on Department
    useEffect(() => {
        if (formData.department) {
            const filtered = allDoctors.filter(doc => doc.department === formData.department || doc.department === 'Diagnostic Medicine'); // House is universal?
            setDoctors(filtered);
        } else {
            setDoctors([]);
        }
    }, [formData.department]);

    // Effect: Calculate Queue/Token Status (Mock Backend Logic)
    useEffect(() => {
        if (formData.doctor && formData.date) {
            // SIMULATE BACKEND: Calculate smart slots
            const maxDailySlots = 50;
            const bufferPercentage = 0.20; // 20% for offline walk-ins
            const onlineCap = Math.floor(maxDailySlots * (1 - bufferPercentage)); // 40 slots online

            // Mock current bookings count (Random logic for demo)
            const mockCurrentBookings = Math.floor(Math.random() * 20); // 0 to 20 (Less busy for demo)

            const isFull = mockCurrentBookings >= onlineCap;
            const nextToken = mockCurrentBookings + 1;

            // Wait Time: Avg 10 mins per patient (Min 3m)
            // Estimated Wait = (Tokens Ahead) * 10 mins
            const tokensAhead = mockCurrentBookings;
            const avgTimePerPatient = 10;
            const waitTime = Math.max(tokensAhead * avgTimePerPatient, 3); // Min 3 mins

            setQueueStatus({
                total: maxDailySlots,
                onlineCap: onlineCap,
                booked: mockCurrentBookings,
                isFull: isFull,
                nextToken: nextToken,
                estimatedWait: `${waitTime} mins`
            });
        } else {
            setQueueStatus(null);
        }
    }, [formData.doctor, formData.date]);


    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Submit clicked. QueueStatus:", queueStatus); // DEBUG

        if (queueStatus?.isFull) {
            alert('Online slots are full for this doctor. Please visit the hospital for a walk-in token.');
            return;
        }

        try {
            // const token = localStorage.getItem('token');
            const payload = {
                hospital,
                visitType,
                bookingType,
                ...formData,
                doctorId: formData.doctor ? parseInt(formData.doctor) : null, // Ensure Int
                tokenNumber: queueStatus.nextToken // Sending the assigned token
            };

            console.log("Sending Appointment Payload:", payload); // DEBUG

            // In real app, backend assigns token. Here we mock it.
            await api.post('/appointments', payload);

            alert(`Appointment Booked Successfully! Token #${queueStatus.nextToken}`); // Instant Feedback
            navigate('/patient/payments', { state: { bookingDetails: payload, queueStatus } });
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.message || err.message || 'Unknown Error';
            alert(`Failed to book appointment: ${msg}`);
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
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-1px' }}>Book Appointment</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Smart Token System • First Come, First Served</p>
                </div>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(2, 132, 199, 0.3)' }}>
                    <Calendar size={30} color="white" />
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -50, right: -50, width: '200px', height: '200px', background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', opacity: 0.05 }}></div>

                {/* Visit Type Toggle */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', background: 'rgba(2, 132, 199, 0.05)', padding: '0.5rem', borderRadius: '50px', border: '1px solid var(--border)' }}>
                        <button
                            onClick={() => setVisitType('normal')}
                            style={{
                                padding: '0.75rem 2rem',
                                borderRadius: '50px',
                                border: 'none',
                                background: visitType === 'normal' ? 'var(--primary)' : 'transparent',
                                color: visitType === 'normal' ? 'white' : 'var(--text-muted)',
                                fontWeight: visitType === 'normal' ? 'bold' : 'normal',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                boxShadow: visitType === 'normal' ? '0 4px 12px rgba(2, 132, 199, 0.2)' : 'none'
                            }}
                        >
                            New Consultation
                        </button>
                        <button
                            onClick={() => setVisitType('follow-up')}
                            style={{
                                padding: '0.75rem 2rem',
                                borderRadius: '50px',
                                border: 'none',
                                background: visitType === 'follow-up' ? 'var(--primary)' : 'transparent',
                                color: visitType === 'follow-up' ? 'white' : 'var(--text-muted)',
                                fontWeight: visitType === 'follow-up' ? 'bold' : 'normal',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                boxShadow: visitType === 'follow-up' ? '0 4px 12px rgba(2, 132, 199, 0.2)' : 'none'
                            }}
                        >
                            Follow-up
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>

                    {/* Section: Hospital & Type */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                                <MapPin size={18} /> Select Hospital Preference
                            </label>
                            <select
                                className="input-field"
                                value={hospital}
                                onChange={(e) => setHospital(e.target.value)}
                                style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }}
                                required
                            >
                                <option value="">-- Choose Branch --</option>
                                <option value="Main Branch">Sanjeevani Main (City Center)</option>
                                <option value="North Wing">North Wing (Specialty Block)</option>
                                <option value="South Clinic">South Clinic (Emergency Only)</option>
                                <option value="East Extension">East Extension (General)</option>
                            </select>
                        </div>

                        {visitType === 'normal' && (
                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                                    <User size={18} /> Who is this for?
                                </label>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <label style={{
                                        flex: 1, padding: '0.75rem', borderRadius: 'var(--radius)',
                                        border: bookingType === 'personal' ? '2px solid var(--primary)' : '1px solid var(--border)',
                                        background: bookingType === 'personal' ? 'rgba(2, 132, 199, 0.1)' : 'var(--surface)',
                                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s'
                                    }}>
                                        <input type="radio" name="bookingType" value="personal" checked={bookingType === 'personal'} onChange={(e) => setBookingType(e.target.value)} style={{ accentColor: 'var(--primary)' }} />
                                        Myself
                                    </label>
                                    <label style={{
                                        flex: 1, padding: '0.75rem', borderRadius: 'var(--radius)',
                                        border: bookingType === 'relative' ? '2px solid var(--primary)' : '1px solid var(--border)',
                                        background: bookingType === 'relative' ? 'rgba(2, 132, 199, 0.1)' : 'var(--surface)',
                                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s'
                                    }}>
                                        <input type="radio" name="bookingType" value="relative" checked={bookingType === 'relative'} onChange={(e) => setBookingType(e.target.value)} style={{ accentColor: 'var(--primary)' }} />
                                        Relative
                                    </label>
                                </div>
                            </div>
                        )}
                    </div>

                    <div style={{ height: '1px', background: 'var(--border)', margin: '1rem 0' }}></div>

                    {/* Section: Patient Details */}
                    <div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FileText size={20} color="var(--primary)" /> Patient Details
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Full Name</label>
                                <input type="text" name="fullName" className="input-field" placeholder="Patient Name" value={formData.fullName} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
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
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Contact Number</label>
                                <input type="tel" name="contactNumber" className="input-field" placeholder="Phone Number" value={formData.contactNumber} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                            </div>
                        </div>
                    </div>

                    {/* Section: Department & Reason (Smart Selector) */}
                    <div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Stethoscope size={20} color="var(--primary)" /> Medical Concern
                        </h3>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                                <Activity size={18} /> Primary Symptom / Reason for Visit
                                <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'var(--primary)', color: 'white' }}>Smart Assist</span>
                            </label>
                            <select
                                name="reasonForVisit"
                                className="input-field"
                                value={formData.reasonForVisit}
                                onChange={handleInputChange}
                                required
                                style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)', width: '100%', fontSize: '1.1rem' }}
                            >
                                <option value="">-- What describes your problem? --</option>
                                {Object.keys(symptomMap).map(reason => (
                                    <option key={reason} value={reason}>{reason}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Recommended Department</label>
                                <input
                                    type="text"
                                    value={formData.department}
                                    readOnly
                                    className="input-field"
                                    style={{ background: 'rgba(2, 132, 199, 0.1)', color: 'var(--primary)', borderColor: 'var(--primary)', fontWeight: 'bold' }}
                                />
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>*Auto-selected based on symptom</span>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Select Specialist</label>
                                <select name="doctor" className="input-field" value={formData.doctor} onChange={handleInputChange} required style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }}>
                                    <option value="">-- Choose Doctor --</option>
                                    {doctors.map(doc => (
                                        <option key={doc.id} value={doc.id} disabled={!doc.isAvailable}>
                                            {doc.name} {doc.isAvailable ? '' : '(Unavailable)'}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section: Date & Token System */}
                    <div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={20} color="var(--primary)" /> Token Scheduling
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Preferred Date</label>
                                <input type="date" name="date" className="input-field" value={formData.date} onChange={handleInputChange} required style={{ width: '100%', background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }} />
                            </div>

                            {/* Token Status Card */}
                            {queueStatus && (
                                <div style={{
                                    background: queueStatus.isFull ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                    border: `1px solid ${queueStatus.isFull ? 'var(--danger)' : 'var(--success)'}`,
                                    borderRadius: 'var(--radius)',
                                    padding: '1.5rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.5rem'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: queueStatus.isFull ? 'var(--danger)' : 'var(--success)', fontWeight: 'bold' }}>
                                        {queueStatus.isFull ? <AlertCircle size={24} /> : <CheckCircle size={24} />}
                                        {queueStatus.isFull ? 'Online Booking Full' : 'Slots Available'}
                                    </div>

                                    {!queueStatus.isFull ? (
                                        <>
                                            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)' }}>
                                                Token #{queueStatus.nextToken}
                                            </div>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                                Estimated Wait: <strong>{queueStatus.estimatedWait}</strong>
                                            </p>
                                            <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', padding: '0.5rem', background: 'rgba(255,255,255,0.5)', borderRadius: '4px' }}>
                                                Note: {queueStatus.onlineCap - queueStatus.booked} online slots remaining today.
                                            </div>
                                        </>
                                    ) : (
                                        <div style={{ color: 'var(--text-main)' }}>
                                            <p>All online tokens for this date have been claimed.</p>
                                            <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                                <strong>Emergency?</strong> Please visit the hospital directly. We keep 20% of slots reserved for walk-ins.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div style={{ marginTop: '1rem' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }}>Additional Details</h3>
                        <textarea
                            name="symptoms"
                            className="input-field"
                            rows="3"
                            placeholder="Describe your symptoms in more detail..."
                            value={formData.symptoms}
                            onChange={handleInputChange}
                            style={{ background: 'var(--surface)', color: 'var(--text-main)', borderColor: 'var(--border)' }}
                        ></textarea>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', marginTop: '1rem' }}>
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={!queueStatus || queueStatus.isFull}
                            style={{
                                width: '100%',
                                padding: '1.25rem',
                                fontSize: '1.25rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '1rem',
                                boxShadow: '0 4px 15px rgba(2, 132, 199, 0.4)',
                                opacity: (!queueStatus || queueStatus.isFull) ? 0.6 : 1,
                                cursor: (!queueStatus || queueStatus.isFull) ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {queueStatus?.isFull ? 'Booking Closed' : 'Confirm Token & Pay'} <ChevronRight size={24} />
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

// CheckCircle Helper
const CheckCircle = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

export default BookAppointment;

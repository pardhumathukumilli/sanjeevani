
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Camera, Save, Edit2 } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../services/api';

const PatientProfile = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    // Mock initial data - should come from API in real implementation
    const [profile, setProfile] = useState({
        fullName: user?.name || 'John Doe',
        age: 30,
        gender: 'MALE',
        mobile: '9876543210',
        email: user?.email || 'john@example.com',
        address: '123 Main St, Springfield',
        aadhaar: '1234-5678-9012',
        photo: null // URL
    });

    const handleInputChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile({ ...profile, photo: reader.result }); // Set Base64 URL
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        try {
            // API call to update profile
            await api.put('/patients/profile', profile);
            console.log('Saving profile:', profile);
            setIsEditing(false);
            alert('Profile Updated Successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to update profile.');
        }
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>My Profile</h1>
                <button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    {isEditing ? <><Save size={18} /> Save Changes</> : <><Edit2 size={18} /> Edit Profile</>}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

                {/* Left Column: Photo & Basic Info */}
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', height: 'fit-content' }}>
                    <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto 1.5rem', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                        {profile.photo ? (
                            <img src={profile.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <User size={64} color="var(--text-muted)" />
                        )}
                        {isEditing && (
                            <label style={{ position: 'absolute', bottom: 0, width: '100%', background: 'rgba(0,0,0,0.5)', padding: '0.5rem', cursor: 'pointer', display: 'flex', justifyContent: 'center' }}>
                                <Camera size={20} color="white" />
                                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                            </label>
                        )}
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{profile.fullName}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Patient ID: #{user?.id || '001'}</p>
                </div>

                {/* Right Column: Detailed Form */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                className="input-field"
                                value={profile.fullName}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Email</label>
                            <input
                                type="email"
                                name="email"
                                className="input-field"
                                value={profile.email}
                                disabled // Email usually cannot be changed easily
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Mobile Number</label>
                            <input
                                type="tel"
                                name="mobile"
                                className="input-field"
                                value={profile.mobile}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Age</label>
                            <input
                                type="number"
                                name="age"
                                className="input-field"
                                value={profile.age}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Gender</label>
                            <select
                                name="gender"
                                className="input-field"
                                value={profile.gender}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            >
                                <option value="MALE">Male</option>
                                <option value="FEMALE">Female</option>
                                <option value="OTHER">Other</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Aadhaar Number</label>
                            <input
                                type="text"
                                name="aadhaar"
                                className="input-field"
                                value={profile.aadhaar}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>Address</label>
                            <textarea
                                name="address"
                                className="input-field"
                                rows="3"
                                value={profile.address}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            ></textarea>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>ID Proof (Upload)</label>
                            <input
                                type="file"
                                className="input-field"
                                disabled={!isEditing}
                            />
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default PatientProfile;


import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, ArrowRight, Activity, Key } from 'lucide-react';
import logo from '../../assets/full_logo_big.png';
import api from '../../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [role, setRole] = useState('PATIENT');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);

    const handleSendOTP = async () => {
        if (!email) {
            setError('Please enter your email to get OTP.');
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            const res = await api.post('/auth/send-otp', { email });
            setSuccessMessage(res.data.message + (res.data.dev_note ? ` (${res.data.dev_note})` : ''));
            setOtpSent(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login(email, password, role, otp);

            if (role === 'PATIENT') navigate('/patient/dashboard');
            else if (role === 'DOCTOR') navigate('/doctor/dashboard');
            else if (role === 'RECEPTIONIST') navigate('/receptionist/dashboard');
            else if (role === 'ADMIN') navigate('/admin/dashboard');
        } catch (err) {
            if (err.response?.data?.otpRequired) {
                setError('OTP is required for Patient login. Please click "Get OTP".');
            } else {
                setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
            {/* Left Side - Brand & Visual */}
            <div style={{
                flex: '1',
                background: 'linear-gradient(135deg, var(--primary) 0%, #0369a1 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '4rem',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: 'inset -10px 0 20px rgba(0,0,0,0.1)'
            }} className="hidden-mobile">
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '600px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '2rem', borderRadius: '50%', marginBottom: '2rem', backdropFilter: 'blur(10px)', display: 'inline-flex' }}>
                        <Activity size={80} color="white" strokeWidth={1.5} />
                    </div>
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '-1px' }}>Sanjeevani</h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, lineHeight: '1.6' }}>
                        Advanced Healthcare Management System. <br /> Connecting patients, doctors, and care effortlessly.
                    </p>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div style={{
                flex: '0 0 500px',
                background: 'var(--bg-card)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '3rem',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.05)',
                position: 'relative'
            }} className="full-width-mobile">

                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <img src={logo} alt="Sanjeevani Logo" style={{ height: '250px', objectFit: 'contain', marginBottom: '1rem' }} />
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-main)' }}>Welcome Back</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Sign in to access your portal</p>
                    </div>

                    {error && (
                        <div style={{
                            padding: '1rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: '#ef4444',
                            borderRadius: '12px',
                            marginBottom: '1.5rem',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            border: '1px solid rgba(239, 68, 68, 0.2)'
                        }}>
                            <Activity size={16} /> {error}
                        </div>
                    )}

                    {successMessage && (
                        <div style={{
                            padding: '1rem',
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: '#10b981',
                            borderRadius: '12px',
                            marginBottom: '1.5rem',
                            fontSize: '0.9rem',
                            border: '1px solid rgba(16, 185, 129, 0.2)'
                        }}>
                            {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role</label>
                            <div className="select-wrapper">
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="input-field"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '2px solid var(--border)', background: 'var(--bg-main)', fontSize: '1rem', transition: 'all 0.3s' }}
                                >
                                    <option value="PATIENT">Patient</option>
                                    <option value="DOCTOR">Doctor</option>
                                    <option value="RECEPTIONIST">Receptionist</option>
                                    <option value="ADMIN">Admin</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <User size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="email"
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px', border: '2px solid var(--border)', background: 'var(--bg-main)', fontSize: '1rem', transition: 'all 0.3s', outline: 'none' }}
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="password"
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px', border: '2px solid var(--border)', background: 'var(--bg-main)', fontSize: '1rem', transition: 'all 0.3s', outline: 'none' }}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                />
                            </div>
                        </div>

                        {role === 'PATIENT' && (
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    OTP Verification
                                    {!otpSent && (
                                        <span onClick={handleSendOTP} style={{ color: 'var(--primary)', cursor: 'pointer', textTransform: 'none' }}>
                                            Get OTP
                                        </span>
                                    )}
                                    {otpSent && <span style={{ color: '#10b981', textTransform: 'none' }}>Sent ✓</span>}
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Key size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="text"
                                        style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px', border: '2px solid var(--border)', background: 'var(--bg-main)', fontSize: '1rem', transition: 'all 0.3s', outline: 'none' }}
                                        placeholder="Enter 4-digit Code"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        // required={role === 'PATIENT'} // Maybe optional until sent? No, required for submit
                                        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    />
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn-primary"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                fontSize: '1.1rem',
                                borderRadius: '12px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '0.5rem',
                                opacity: isLoading ? 0.7 : 1,
                                cursor: isLoading ? 'not-allowed' : 'pointer'
                            }}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing In...' : 'Sign In'} <ArrowRight size={20} />
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        New to Sanjeevani? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none' }}>Create an Account</Link>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .hidden-mobile { display: none !important; }
                    .full-width-mobile { flex: 1 !important; max-width: 100% !important; }
                }
            `}</style>
        </div>
    );
};

export default Login;

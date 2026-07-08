import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Send, MessageSquare, ShieldCheck, User2, Monitor } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const VideoConsultation = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams(); // appointment id

    // Call controls
    const [muted, setMuted] = useState(false);
    const [videoOff, setVideoOff] = useState(false);
    const [screenShare, setScreenShare] = useState(false);

    // Chat
    const [messages, setMessages] = useState([
        { sender: 'Dr. Ramesh Kumar', text: 'Hello! I am reviewing your case files. How can I help you today?', time: '08:00 AM' }
    ]);
    const [inputText, setInputText] = useState('');
    const chatEndRef = useRef(null);

    // Local Video Cam stream reference
    const localVideoRef = useRef(null);
    const [stream, setStream] = useState(null);

    useEffect(() => {
        // Scroll chat to bottom
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Setup local webcam
    useEffect(() => {
        if (!videoOff) {
            navigator.mediaDevices.getUserMedia({ video: true, audio: true })
                .then(userStream => {
                    setStream(userStream);
                    if (localVideoRef.current) {
                        localVideoRef.current.srcObject = userStream;
                    }
                })
                .catch(err => {
                    console.warn('Webcam permission denied or unavailable', err);
                });
        } else {
            stopStream();
        }

        return () => stopStream();
    }, [videoOff]);

    const stopStream = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        const newMsg = {
            sender: user?.name || 'Gauri Malhotra',
            text: inputText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newMsg]);
        setInputText('');

        // Mock response from Doctor after 2.5 seconds
        setTimeout(() => {
            let replyText = "Understood. Please continue. I'm noting down these details.";
            if (inputText.toLowerCase().includes('pain') || inputText.toLowerCase().includes('fever')) {
                replyText = "I see. Let's look at updating your prescription. I'll add an anti-inflammatory medication.";
            } else if (inputText.toLowerCase().includes('hello') || inputText.toLowerCase().includes('hi')) {
                replyText = "Hi there! How have your symptoms changed since our last appointment?";
            } else if (inputText.toLowerCase().includes('bye') || inputText.toLowerCase().includes('thank')) {
                replyText = "You're welcome! I will finalize the digital prescription. Take care.";
            }

            setMessages(prev => [...prev, {
                sender: 'Dr. Ramesh Kumar',
                text: replyText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 2500);
    };

    const handleEndCall = () => {
        stopStream();
        // Redirect back based on user role
        if (user?.role === 'DOCTOR') {
            navigate('/doctor/queue');
        } else {
            navigate('/patient/dashboard');
        }
    };

    return (
        <div style={{
            height: '100vh',
            width: '100vw',
            backgroundColor: '#090d16',
            color: 'white',
            display: 'flex',
            overflow: 'hidden',
            fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
            {/* Left side: Video Call Stream Grid */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', padding: '1rem' }}>
                
                {/* Safe & Secure banner */}
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    zIndex: 10,
                    background: 'rgba(9, 13, 22, 0.75)',
                    padding: '8px 16px',
                    borderRadius: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '0.85rem'
                }}>
                    <ShieldCheck size={16} className="text-green-400" />
                    <span>Secure End-to-End Encrypted Consultation</span>
                </div>

                {/* Video Streams Container */}
                <div style={{ flex: 1, display: 'grid', gridTemplateRows: '1fr', position: 'relative', borderRadius: '15px', overflow: 'hidden', background: '#121926', marginBottom: '1rem' }}>
                    
                    {/* Main Window: Doctor's Stream */}
                    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        
                        {/* Fake Doctor Video (Avatar or visual placeholder since we simulate WebRTC) */}
                        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '4px solid rgba(255,255,255,0.1)',
                                fontSize: '2.5rem',
                                color: 'white',
                                fontWeight: 'bold',
                                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                            }}>
                                DR
                            </div>
                            <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>Dr. Ramesh Kumar (Consultant)</span>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Camera feed active</span>
                        </div>

                        {/* Visual Pulse effect in bottom left of Doctor frame */}
                        <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(0,0,0,0.5)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                            <span>Dr. Ramesh Kumar</span>
                        </div>
                    </div>

                    {/* PiP Window: Patient's Local Stream */}
                    <div style={{
                        position: 'absolute',
                        bottom: '20px',
                        right: '20px',
                        width: '180px',
                        height: '135px',
                        backgroundColor: '#1f2937',
                        borderRadius: '12px',
                        border: '2px solid rgba(255,255,255,0.2)',
                        overflow: 'hidden',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                        zIndex: 5
                    }}>
                        {!videoOff && stream ? (
                            <video 
                                ref={localVideoRef} 
                                autoPlay 
                                playsInline 
                                muted 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                            />
                        ) : (
                            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                <User2 size={24} />
                                <span>You (Camera Off)</span>
                            </div>
                        )}
                    </div>

                </div>

                {/* Call Control Center Panel */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '20px',
                    padding: '1rem',
                    background: '#121926',
                    borderRadius: '15px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    <button 
                        onClick={() => setMuted(!muted)} 
                        style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            background: muted ? '#ef4444' : '#1f2937',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background 0.2s'
                        }}
                    >
                        {muted ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>

                    <button 
                        onClick={() => setVideoOff(!videoOff)} 
                        style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            background: videoOff ? '#ef4444' : '#1f2937',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background 0.2s'
                        }}
                    >
                        {videoOff ? <VideoOff size={20} /> : <Video size={20} />}
                    </button>

                    <button 
                        onClick={() => setScreenShare(!screenShare)} 
                        style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            background: screenShare ? '#3b82f6' : '#1f2937',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background 0.2s'
                        }}
                    >
                        <Monitor size={20} />
                    </button>

                    <button 
                        onClick={handleEndCall} 
                        style={{
                            width: '60px',
                            height: '50px',
                            borderRadius: '30px',
                            background: '#ef4444',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 15px rgba(239,68,68,0.4)',
                            transition: 'background 0.2s'
                        }}
                    >
                        <PhoneOff size={22} />
                    </button>
                </div>

            </div>

            {/* Right side: Secure Chat Panel */}
            <div style={{
                width: '380px',
                borderLeft: '1px solid rgba(255,255,255,0.08)',
                background: '#121926',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
            }}>
                {/* Header */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MessageSquare size={20} className="text-primary" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Consultation Chat</h3>
                </div>

                {/* Messages Body */}
                <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {messages.map((msg, index) => {
                        const isDoctor = msg.sender.startsWith('Dr.');
                        return (
                            <div key={index} style={{
                                alignSelf: isDoctor ? 'flex-start' : 'flex-end',
                                maxWidth: '85%'
                            }}>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '3px', textAlign: isDoctor ? 'left' : 'right' }}>
                                    {msg.sender}
                                </span>
                                <div style={{
                                    padding: '10px 14px',
                                    borderRadius: '15px',
                                    fontSize: '0.9rem',
                                    background: isDoctor ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
                                    color: 'white',
                                    borderTopLeftRadius: isDoctor ? '4px' : '15px',
                                    borderTopRightRadius: isDoctor ? '15px' : '4px'
                                }}>
                                    {msg.text}
                                </div>
                                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginTop: '2px', textAlign: isDoctor ? 'left' : 'right' }}>
                                    {msg.time}
                                </span>
                            </div>
                        );
                    })}
                    <div ref={chatEndRef} />
                </div>

                {/* Text input */}
                <div style={{ padding: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: '8px' }}>
                    <input 
                        type="text" 
                        placeholder="Type secure message..." 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        style={{
                            flex: 1,
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            padding: '10px 15px',
                            borderRadius: '20px',
                            color: 'white',
                            outline: 'none',
                            fontSize: '0.9rem'
                        }}
                    />
                    <button 
                        onClick={handleSendMessage}
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--primary)',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <Send size={16} />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default VideoConsultation;

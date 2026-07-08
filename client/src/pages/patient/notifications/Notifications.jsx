
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Calendar, Info, CheckCircle, X } from 'lucide-react';

const Notifications = () => {
    const navigate = useNavigate();
    const [selectedNotification, setSelectedNotification] = useState(null);

    // Mock Notifications Data
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Appointment Confirmed', message: 'Your appointment with Dr. House is confirmed for Tomorrow at 10:00 AM.', type: 'success', date: '2 mins ago', read: false },
        { id: 2, title: 'Lab Report Ready', message: 'Your blood test report is ready for download.', type: 'info', date: '1 hour ago', read: false },
        { id: 3, title: 'Payment Successful', message: 'Payment of $50 for consultation ID #12345 received.', type: 'success', date: 'Yesterday', read: true },
        { id: 4, title: 'System Maintenance', message: 'The portal will be down for maintenance on Sunday 2 AM - 4 AM.', type: 'warning', date: '2 days ago', read: true },
    ]);

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Notifications</h1>
                <button
                    onClick={clearAll}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', textDecoration: 'underline', cursor: 'pointer' }}
                >
                    Clear All
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                {notifications.length === 0 ? (
                    <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        <Bell size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>No new notifications</p>
                    </div>
                ) : (
                    <div>
                        {notifications.map(notification => (
                            <div
                                key={notification.id}
                                style={{
                                    padding: '1.5rem',
                                    borderBottom: '1px solid var(--border)',
                                    background: notification.read ? 'transparent' : 'rgba(79, 70, 229, 0.03)',
                                    display: 'flex',
                                    gap: '1rem'
                                }}
                            >
                                <div style={{
                                    padding: '0.75rem',
                                    borderRadius: '50%',
                                    background: notification.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : notification.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                    color: notification.type === 'success' ? 'var(--success)' : notification.type === 'warning' ? 'var(--warning)' : 'var(--primary)',
                                    height: 'fit-content'
                                }}>
                                    {notification.type === 'success' ? <CheckCircle size={20} /> : notification.type === 'warning' ? <Info size={20} /> : <Calendar size={20} />}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                        <h3 style={{ fontWeight: '600', color: notification.read ? 'var(--text-main)' : 'var(--primary)' }}>{notification.title}</h3>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notification.date}</span>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{notification.message}</p>
                                    {!notification.read && (
                                        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                            <button
                                                onClick={() => setSelectedNotification(notification)}
                                                style={{ fontSize: '0.75rem', color: 'var(--primary)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                                            >
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => markAsRead(notification.id)}
                                                style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
                                            >
                                                Mark as read
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Notification Details Modal */}
            {selectedNotification && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backdropFilter: 'blur(2px)'
                }}>
                    <div style={{
                        background: 'white', padding: '2rem', borderRadius: '1rem', width: '90%', maxWidth: '500px',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    padding: '0.5rem', borderRadius: '50%',
                                    background: selectedNotification.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : selectedNotification.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                    color: selectedNotification.type === 'success' ? 'var(--success)' : selectedNotification.type === 'warning' ? 'var(--warning)' : 'var(--primary)'
                                }}>
                                    {selectedNotification.type === 'success' ? <CheckCircle size={24} /> : selectedNotification.type === 'warning' ? <Info size={24} /> : <Calendar size={24} />}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Notification Details</h3>
                            </div>
                            <button onClick={() => setSelectedNotification(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}>&times;</button>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{selectedNotification.title}</p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Received: {selectedNotification.date}</p>

                            <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                                <p style={{ lineHeight: '1.6', color: 'var(--text-main)' }}>{selectedNotification.message}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                            <button
                                onClick={() => { markAsRead(selectedNotification.id); setSelectedNotification(null); }}
                                className="btn-primary"
                                style={{ padding: '0.75rem 1.5rem' }}
                            >
                                Mark as Read & Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Notifications;

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Building2, MapPin, CheckCircle, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const IcuBeds = () => {
    const navigate = useNavigate();
    const [hospitals, setHospitals] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedHospital, setSelectedHospital] = useState(null);

    useEffect(() => {
        fetchIcuData();
    }, []);

    const fetchIcuData = async () => {
        try {
            const res = await axios.get(`${API_URL}/emergency/icu-beds`, { withCredentials: true });
            setHospitals(res.data);
        } catch (error) {
            console.error('Failed to fetch ICU beds', error);
        }
    };

    const filteredHospitals = hospitals.filter(h =>
        h.hospitalName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <button 
                onClick={() => navigate('/patient/dashboard')} 
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1.5rem', fontWeight: '500' }}
            >
                <ArrowLeft size={18} /> Back to Dashboard
            </button>

            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
                <div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        ICU Bed Availability
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Real-time status updates of intensive care unit (ICU) beds across nearest emergency centers.
                    </p>
                </div>
                
                {/* Search Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', padding: '10px 15px', borderRadius: '30px', width: '300px' }}>
                    <Search size={18} style={{ color: 'var(--text-muted)' }} />
                    <input 
                        type="text" 
                        placeholder="Search hospitals..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ background: 'none', border: 'none', outline: 'none', color: 'white', width: '100%', fontSize: '0.9rem' }}
                    />
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {filteredHospitals.map((hosp) => {
                    const available = hosp.totalBeds - hosp.occupiedBeds;
                    const occupancyRate = (hosp.occupiedBeds / hosp.totalBeds) * 100;
                    
                    // Style parameters based on occupancy
                    const isHighRisk = available <= 3;
                    const color = isHighRisk ? '#ef4444' : available < 10 ? '#f59e0b' : '#10b981';

                    return (
                        <div 
                            key={hosp.id} 
                            className="glass-panel" 
                            style={{ 
                                padding: '2rem', 
                                borderLeft: `6px solid ${color}`,
                                display: 'flex', 
                                flexDirection: 'column', 
                                justifyContent: 'space-between',
                                gap: '1.5rem',
                                opacity: available === 0 ? 0.6 : 1
                            }}
                        >
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '10px', marginBottom: '8px' }}>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0 }}>{hosp.hospitalName}</h3>
                                    <Building2 size={24} style={{ color: color, opacity: 0.8 }} />
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                                    <MapPin size={14} />
                                    <span>{hosp.distance} km away</span>
                                </div>

                                {/* Circular Bed Counter details */}
                                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                    
                                    {/* Occupancy Donut Sim */}
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        background: `conic-gradient(${color} ${occupancyRate}%, rgba(255,255,255,0.05) 0)`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        position: 'relative'
                                    }}>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: '#18181b', // matching main theme background
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <span style={{ fontSize: '1.1rem', fontWeight: '800', color: color }}>
                                                {available}
                                            </span>
                                            <span style={{ fontSize: '0.55rem', opacity: 0.6, fontWeight: 'bold' }}>
                                                VACANT
                                            </span>
                                        </div>
                                    </div>

                                    {/* Text values */}
                                    <div>
                                        <div style={{ fontSize: '0.9rem', marginBottom: '4px' }}>
                                            Total ICU Beds: <strong>{hosp.totalBeds}</strong>
                                        </div>
                                        <div style={{ fontSize: '0.9rem', marginBottom: '4px' }}>
                                            Occupied: <strong>{hosp.occupiedBeds}</strong>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: color, fontWeight: '600' }}>
                                            {available === 0 ? 'Full' : isHighRisk ? 'Critical Capacity' : 'Available'}
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <button 
                                disabled={available === 0}
                                className="btn-primary" 
                                style={{ 
                                    backgroundColor: selectedHospital?.id === hosp.id ? '#10b981' : 'transparent',
                                    color: selectedHospital?.id === hosp.id ? 'white' : 'var(--primary)',
                                    border: `1.5px solid ${selectedHospital?.id === hosp.id ? '#10b981' : 'var(--primary)'}`,
                                    padding: '10px'
                                }}
                                onClick={() => setSelectedHospital(selectedHospital?.id === hosp.id ? null : hosp)}
                            >
                                {selectedHospital?.id === hosp.id ? (
                                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                        <CheckCircle size={16} /> Targeted for Dispatch
                                    </span>
                                ) : 'Target Hospital'}
                            </button>
                        </div>
                    );
                })}
            </div>
            
            {selectedHospital && (
                <div className="glass-panel animate-pulse" style={{ padding: '1.5rem', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <ShieldAlert size={24} className="text-blue-500" />
                        <div>
                            <h4 style={{ margin: 0, fontWeight: 'bold' }}>Target Hospital Confirmed</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                If you request an ambulance or trigger SOS, they will dispatch to <strong>{selectedHospital.hospitalName}</strong>.
                            </p>
                        </div>
                    </div>
                    <button className="btn-primary" onClick={() => navigate('/patient/sos')}>
                        Go to SOS Dispatcher
                    </button>
                </div>
            )}
        </div>
    );
};

export default IcuBeds;

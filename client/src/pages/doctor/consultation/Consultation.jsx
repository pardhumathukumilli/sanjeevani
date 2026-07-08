
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, FileText, Plus, Trash2, Save, Send, Activity, Clock } from 'lucide-react';

const Consultation = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Mock Patient Data (In real app, fetch using ID)
    const patientUrl = {
        name: 'Alice Smith',
        age: 28,
        gender: 'Female',
        id: 'PT-10234',
        bloodGroup: 'O+',
        allergies: 'Penicillin',
        history: ['Mild Asthma', 'Migraine']
    };

    const [diagnosis, setDiagnosis] = useState('');
    const [notes, setNotes] = useState('');

    // Prescription State
    const [medicines, setMedicines] = useState([
        { name: '', dosage: '', frequency: '1-0-1', duration: '5 days' }
    ]);

    const addMedicine = () => {
        setMedicines([...medicines, { name: '', dosage: '', frequency: '1-0-1', duration: '3 days' }]);
    };

    const removeMedicine = (index) => {
        const newMeds = medicines.filter((_, i) => i !== index);
        setMedicines(newMeds);
    };

    const handleMedicineChange = (index, field, value) => {
        const newMeds = [...medicines];
        newMeds[index][field] = value;
        setMedicines(newMeds);
    };

    const handleFinish = () => {
        // API call to save Consultation
        console.log('Finishing Consultation:', { diagnosis, notes, medicines });
        alert('Consultation Completed! Prescription sent to patient.');
        navigate('/doctor/queue');
    };

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', height: 'calc(100vh - 4rem)', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

            {/* Left Panel: Patient History & Vitals */}
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflowY: 'auto' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '80px', height: '80px', background: '#e2e8f0', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={40} color="var(--text-muted)" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{patientUrl.name}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{patientUrl.age} Yrs • {patientUrl.gender}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'rgba(241, 245, 249, 0.5)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                    <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Blood Group</span>
                        <p style={{ fontWeight: '600' }}>{patientUrl.bloodGroup}</p>
                    </div>
                    <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Allergies</span>
                        <p style={{ fontWeight: '600', color: 'var(--danger)' }}>{patientUrl.allergies}</p>
                    </div>
                </div>

                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity size={18} color="var(--primary)" /> Medical History
                    </h3>
                    <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                        {patientUrl.history.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>

                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={18} color="var(--primary)" /> Past Visits
                    </h3>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        <p style={{ marginBottom: '0.5rem' }}>• 10 Oct 2023 - Viral Fever</p>
                        <p>• 15 Aug 2023 - General Checkup</p>
                    </div>
                </div>
            </div>

            {/* Right Panel: Clinical Notes & Prescription */}
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '700' }}>Consultation & Prescription</h1>
                    <div style={{ color: 'var(--text-muted)' }}>ID: #{patientUrl.id}</div>
                </div>

                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1 }}>

                    {/* Diagnosis */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Diagnosis / Symptoms</label>
                        <textarea
                            className="input-field"
                            rows="3"
                            placeholder="Enter clinical diagnosis..."
                            value={diagnosis}
                            onChange={(e) => setDiagnosis(e.target.value)}
                        ></textarea>
                    </div>

                    {/* Prescription Table */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <label style={{ fontWeight: '600' }}>Prescription</label>
                            <button onClick={addMedicine} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '500' }}>
                                <Plus size={16} /> Add Medicine
                            </button>
                        </div>

                        <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead style={{ background: 'rgba(241, 245, 249, 0.5)' }}>
                                    <tr>
                                        <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.875rem' }}>Medicine Name</th>
                                        <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.875rem' }}>Dosage (mg)</th>
                                        <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.875rem' }}>Frequency</th>
                                        <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.875rem' }}>Duration</th>
                                        <th style={{ width: '50px' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {medicines.map((med, index) => (
                                        <tr key={index} style={{ borderTop: '1px solid var(--border)' }}>
                                            <td style={{ padding: '0.5rem' }}>
                                                <input type="text" placeholder="e.g. Paracetamol" className="input-field" style={{ border: 'none' }} value={med.name} onChange={(e) => handleMedicineChange(index, 'name', e.target.value)} />
                                            </td>
                                            <td style={{ padding: '0.5rem' }}>
                                                <input type="text" placeholder="500" className="input-field" style={{ border: 'none' }} value={med.dosage} onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)} />
                                            </td>
                                            <td style={{ padding: '0.5rem' }}>
                                                <select className="input-field" style={{ border: 'none' }} value={med.frequency} onChange={(e) => handleMedicineChange(index, 'frequency', e.target.value)}>
                                                    <option>1-0-1</option>
                                                    <option>1-1-1</option>
                                                    <option>1-0-0</option>
                                                    <option>0-0-1</option>
                                                </select>
                                            </td>
                                            <td style={{ padding: '0.5rem' }}>
                                                <input type="text" placeholder="5 days" className="input-field" style={{ border: 'none' }} value={med.duration} onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)} />
                                            </td>
                                            <td style={{ padding: '0.5rem', textAlign: 'center' }}>
                                                <button onClick={() => removeMedicine(index)} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', opacity: 0.6 }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Lab Tests */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Lab Tests (Optional)</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="e.g. CBC, X-Ray Chest (Comma separated)"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    {/* Actions */}
                    <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
                        <button className="btn-primary" style={{ flex: 1, backgroundColor: 'var(--text-muted)' }} onClick={() => navigate('/doctor/queue')}>
                            Cancel
                        </button>
                        <button className="btn-primary" style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={handleFinish}>
                            <Send size={18} /> Complete & Send
                        </button>
                    </div>

                </form>
            </div>

        </div>
    );
};

export default Consultation;

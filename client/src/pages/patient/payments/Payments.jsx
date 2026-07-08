
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Download, CheckCircle, Clock } from 'lucide-react';
import PaymentModal from '../../../components/PaymentModal';
import { downloadReport } from '../../../services/mockDownload';

const Payments = () => {
    const navigate = useNavigate();

    // Mock Bills Data
    const [bills, setBills] = useState([
        { id: 12345, description: 'Consultation - Dr. House', date: '2023-11-15', amount: 50, status: 'Pending' },
        { id: 12344, description: 'Blood Test (CBC)', date: '2023-10-01', amount: 30, status: 'Paid' },
        { id: 12300, description: 'X-Ray Scan', date: '2023-09-15', amount: 120, status: 'Paid' },
    ]);

    const [selectedBill, setSelectedBill] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openPaymentModal = (bill) => {
        setSelectedBill(bill);
        setIsModalOpen(true);
    };

    const handlePaymentComplete = () => {
        if (selectedBill) {
            setBills(bills.map(bill => bill.id === selectedBill.id ? { ...bill, status: 'Paid' } : bill));
        }
        setIsModalOpen(false);
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>Payments & Bills</h1>

            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(241, 245, 249, 0.5)', borderBottom: '1px solid var(--border)' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)' }}>Description</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)' }}>Date</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)' }}>Amount</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'right', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bills.map(bill => (
                            <tr key={bill.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>
                                    {bill.description}
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: #{bill.id}</div>
                                </td>
                                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{bill.date}</td>
                                <td style={{ padding: '1rem', fontWeight: '600' }}>${bill.amount}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.75rem',
                                        background: bill.status === 'Paid' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                        color: bill.status === 'Paid' ? 'var(--success)' : 'var(--warning)',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.25rem'
                                    }}>
                                        {bill.status === 'Paid' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                        {bill.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    {bill.status === 'Pending' ? (
                                        <button
                                            onClick={() => openPaymentModal(bill)}
                                            className="btn-primary"
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', cursor: 'pointer' }}
                                        >
                                            Pay Now
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => downloadReport(`Receipt_${bill.id}.pdf`, `Payment Receipt`, `Receipt for ${bill.description}.\nAmount: $${bill.amount}\nStatus: Paid`)}
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: 'var(--radius)', color: 'var(--text-muted)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                                        >
                                            <Download size={14} /> Receipt
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Payment Methods Placeholder - Replaced by Modal functionality, kept for visual if needed but can be removed or simplified */}
            <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px dashed var(--border)', borderRadius: 'var(--radius)', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p style={{ marginBottom: '1rem' }}>Saved Cards & Payment Methods</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', opacity: 0.5 }}>
                    <CreditCard size={32} />
                    <CreditCard size={32} />
                </div>
            </div>

            {selectedBill && (
                <PaymentModal
                    isOpen={isModalOpen}
                    onClose={handlePaymentComplete}
                    amount={selectedBill.amount}
                    patientName="CurrentUser (Self)" // Ideally from Auth Context
                    description={selectedBill.description}
                />
            )}
        </div>
    );
};

export default Payments;

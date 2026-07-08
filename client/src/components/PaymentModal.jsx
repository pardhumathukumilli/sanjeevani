
import React, { useState } from 'react';
import { X, Check, Loader, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import logo from '../assets/full_logo_big.png';
import qrCode from '../assets/payment_qr.png';

const PaymentModal = ({ isOpen, onClose, amount, patientName, description }) => {
    const [step, setStep] = useState('method'); // method, scan, card, verifying, success
    const [method, setMethod] = useState(''); // upi, card, netbanking
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleMethodSelect = (selectedMethod) => {
        setMethod(selectedMethod);
        if (selectedMethod === 'upi') setStep('scan');
        else if (selectedMethod === 'card') setStep('card');
        else if (selectedMethod === 'netbanking') handlePayment(); // Direct verify for netbanking mock
    };

    const handlePayment = () => {
        setStep('verifying');
        setLoading(true);
        // Simulate payment verification
        setTimeout(() => {
            setLoading(false);
            setStep('success');
        }, 2500);
    };

    const generateReceipt = () => {
        const doc = new jsPDF();

        // Add Header
        doc.setFillColor(2, 132, 199); // Brand Blue
        doc.rect(0, 0, 210, 40, 'F');

        doc.setFontSize(22);
        doc.setTextColor(255, 255, 255); // White
        doc.text("Sanjeevani Healthcare", 105, 20, { align: 'center' });

        doc.setFontSize(12);
        doc.text("Official Payment Receipt", 105, 30, { align: 'center' });

        // Details
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(14);
        doc.text(`Receipt ID: #${Math.floor(Math.random() * 100000)}`, 20, 60);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 70);

        doc.setLineWidth(0.5);
        doc.line(20, 75, 190, 75);

        doc.text(`Patient Name: ${patientName}`, 20, 90);
        doc.text(`Description: ${description}`, 20, 100);
        doc.text(`Payment Method: ${method.toUpperCase()}`, 20, 110);

        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text(`Amount Paid: ₹${amount}`, 190, 130, { align: 'right' });

        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text("This is a computer generated receipt and does not require a physical signature.", 105, 280, { align: 'center' });

        doc.save(`Sanjeevani_Receipt_${Date.now()}.pdf`);
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(5px)'
        }}>
            <div className="glass-panel" style={{ width: '450px', padding: '0', overflow: 'hidden', position: 'relative', border: '1px solid var(--primary)', background: 'white' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'white', border: 'none', borderRadius: '50%', padding: '0.25rem', cursor: 'pointer', zIndex: 10 }}>
                    <X size={20} color="var(--text-muted)" />
                </button>

                {/* Header */}
                <div style={{ background: 'var(--primary)', padding: '1.5rem', textAlign: 'center', color: 'white' }}>
                    <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>Payment Gateway</h2>
                    <p style={{ marginTop: '0.5rem', opacity: 0.9 }}>Secure Transaction • ₹{amount}</p>
                </div>

                <div style={{ padding: '2rem' }}>
                    {step === 'method' && (
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <p style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-muted)' }}>Select Payment Method:</p>
                            <button onClick={() => handleMethodSelect('upi')} className="btn-secondary" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--border)', borderRadius: '0.5rem', cursor: 'pointer' }}>
                                <div style={{ background: '#f0f9ff', padding: '0.5rem', borderRadius: '50%' }}><Download size={20} color="var(--primary)" /></div> {/* Using Download icon as placeholder for QR */}
                                <div style={{ textAlign: 'left' }}>
                                    <span style={{ display: 'block', fontWeight: 'bold' }}>UPI / QR Code</span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>GPay, PhonePe, Paytm</span>
                                </div>
                            </button>
                            <button onClick={() => handleMethodSelect('card')} className="btn-secondary" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--border)', borderRadius: '0.5rem', cursor: 'pointer' }}>
                                <div style={{ background: '#ecfdf5', padding: '0.5rem', borderRadius: '50%' }}><Check size={20} color="var(--success)" /></div> {/* Using Check as placeholder */}
                                <div style={{ textAlign: 'left' }}>
                                    <span style={{ display: 'block', fontWeight: 'bold' }}>Credit / Debit Card</span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Visa, Mastercard, RuPay</span>
                                </div>
                            </button>
                            <button onClick={() => handleMethodSelect('netbanking')} className="btn-secondary" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--border)', borderRadius: '0.5rem', cursor: 'pointer' }}>
                                <div style={{ background: '#fffbeb', padding: '0.5rem', borderRadius: '50%' }}><Loader size={20} color="var(--warning)" /></div> {/* Placeholder */}
                                <div style={{ textAlign: 'left' }}>
                                    <span style={{ display: 'block', fontWeight: 'bold' }}>Net Banking</span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>All Indian Banks</span>
                                </div>
                            </button>
                        </div>
                    )}

                    {step === 'scan' && (
                        <div style={{ textAlign: 'center' }}>
                            <p style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Scan to pay <strong>₹{amount}</strong></p>
                            <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', display: 'inline-block', marginBottom: '1.5rem' }}>
                                <img src={qrCode} alt="Scan QR" style={{ width: '180px', height: '180px' }} />
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                UPI ID: sanjeevani@upi <br />
                                <small>Ref: {description}</small>
                            </p>
                            <button className="btn-primary" style={{ width: '100%' }} onClick={handlePayment}>
                                I have made the payment
                            </button>
                            <button onClick={() => setStep('method')} style={{ marginTop: '1rem', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>Change Method</button>
                        </div>
                    )}

                    {step === 'card' && (
                        <div style={{ textAlign: 'center' }}>
                            <p style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Enter Card Details</p>
                            <input type="text" placeholder="Card Number" style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', border: '1px solid var(--border)', borderRadius: '4px' }} />
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <input type="text" placeholder="MM/YY" style={{ width: '50%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '4px' }} />
                                <input type="text" placeholder="CVV" style={{ width: '50%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '4px' }} />
                            </div>
                            <button className="btn-primary" style={{ width: '100%' }} onClick={handlePayment}>
                                Pay ₹{amount}
                            </button>
                            <button onClick={() => setStep('method')} style={{ marginTop: '1rem', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}>Change Method</button>
                        </div>
                    )}

                    {step === 'verifying' && (
                        <div style={{ padding: '2rem 0', textAlign: 'center' }}>
                            <Loader size={48} className="spin" style={{ color: 'var(--primary)', margin: '0 auto 1rem' }} />
                            <h3 style={{ color: 'var(--text-main)' }}>Verifying Payment...</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Please do not close this window.</p>
                            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } } .spin { animation: spin 1s linear infinite; }`}</style>
                        </div>
                    )}

                    {step === 'success' && (
                        <div style={{ padding: '1rem 0', textAlign: 'center' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                <Check size={40} color="var(--success)" />
                            </div>
                            <h3 style={{ color: 'var(--success)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Payment Successful!</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Transaction ID: TXN-{Math.floor(Math.random() * 1000000)}</p>

                            <button
                                onClick={generateReceipt}
                                className="btn-primary"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}
                            >
                                <Download size={20} /> Download Receipt
                            </button>
                            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textDecoration: 'underline', cursor: 'pointer' }}>
                                Close Window
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;

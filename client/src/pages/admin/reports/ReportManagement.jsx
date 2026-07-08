
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Upload, CheckCircle, XCircle, Eye, Download, Bot, Loader } from 'lucide-react';
import { downloadReport } from '../../../services/mockDownload';

const ReportManagement = () => {
    const navigate = useNavigate();

    // Mock Reports Data
    const [reports, setReports] = useState([
        { id: 1, patient: 'Alice Smith', type: 'Blood Test', date: '2023-10-24', status: 'Pending', file: 'report_1.pdf' },
        { id: 2, patient: 'Bob Jones', type: 'X-Ray', date: '2023-10-23', status: 'Approved', file: 'xray_scan.jpg' },
        { id: 3, patient: 'Charlie Day', type: 'MRI Scan', date: '2023-10-22', status: 'Rejected', file: 'mri_scan.pdf' },
    ]);

    const [processingId, setProcessingId] = useState(null);

    const handleAction = (id, action) => {
        if (action === 'Approved') {
            // Simulate AI Processing
            setProcessingId(id);
            setTimeout(() => {
                alert(`🤖 AI Agent: Analyzing Report for Patient #${id}...\n\n✅ Analysis Complete: No critical anomalies found.\n📧 Sending automated email with report attachment to patient...`);
                setReports(reports.map(r => r.id === id ? { ...r, status: action } : r));
                setProcessingId(null);
            }, 2000);
        } else {
            setReports(reports.map(r => r.id === id ? { ...r, status: action } : r));
        }
    };

    return (
        <div className="layout-container">
            <button onClick={() => navigate('/admin/dashboard')} style={{ marginBottom: '1rem', border: 'none', background: 'transparent', color: 'var(--text-muted)' }}>
                &larr; Back to Dashboard
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Lab Reports Management</h1>
                <button
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => alert('File Upload Mock Triggered')}
                >
                    <Upload size={18} /> Upload New Report
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(241, 245, 249, 0.5)', borderBottom: '1px solid var(--border)' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Patient Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Report Type</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Date</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'right', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map(report => (
                            <tr key={report.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>{report.patient}</td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FileText size={16} color="var(--primary)" />
                                        {report.type}
                                    </div>
                                </td>
                                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{report.date}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.75rem',
                                        background: report.status === 'Approved' ? 'rgba(16, 185, 129, 0.1)' : report.status === 'Rejected' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                        color: report.status === 'Approved' ? 'var(--success)' : report.status === 'Rejected' ? 'var(--danger)' : 'var(--warning)'
                                    }}>
                                        {report.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                        <button
                                            onClick={() => window.open(`https://example.com/files/${report.file}`, '_blank')}
                                            title="View"
                                            style={{ padding: '0.5rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: 'var(--radius)', cursor: 'pointer' }}
                                        >
                                            <Eye size={16} />
                                        </button>

                                        {report.status === 'Pending' && (
                                            <>
                                                <>
                                                    <button
                                                        onClick={() => handleAction(report.id, 'Approved')}
                                                        title="Approve & Send via AI"
                                                        disabled={processingId === report.id}
                                                        style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', border: 'none', borderRadius: 'var(--radius)', color: 'var(--success)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                                                    >
                                                        {processingId === report.id ? <Loader size={16} className="spin" /> : <Bot size={16} />}
                                                        {processingId === report.id ? 'Sending...' : 'Approve'}
                                                    </button>
                                                    <button onClick={() => handleAction(report.id, 'Rejected')} title="Reject" style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', border: 'none', borderRadius: 'var(--radius)', color: 'var(--danger)', cursor: 'pointer' }}><XCircle size={16} /></button>
                                                </>
                                            </>
                                        )}

                                        <button
                                            onClick={() => downloadReport(report.file)}
                                            title="Download"
                                            style={{ padding: '0.5rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: 'var(--radius)', cursor: 'pointer' }}
                                        >
                                            <Download size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReportManagement;

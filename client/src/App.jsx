
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import BookAppointment from './pages/patient/appointment/BookAppointment';
import EmergencyBooking from './pages/patient/appointment/EmergencyBooking';
import PatientHistory from './pages/patient/history/PatientHistory';
import PatientProfile from './pages/patient/profile/PatientProfile';
import AccountSettings from './pages/patient/settings/AccountSettings';
import Notifications from './pages/patient/notifications/Notifications';
import Payments from './pages/patient/payments/Payments';

import SmartwatchDemo from './pages/patient/SmartwatchDemo';
import SosDashboard from './pages/patient/emergency/SosDashboard';
import IcuBeds from './pages/patient/emergency/IcuBeds';
import VideoConsultation from './pages/patient/appointment/VideoConsultation';

import DoctorDashboard from './pages/doctor/DoctorDashboard';
import LiveQueue from './pages/doctor/queue/LiveQueue';
import Consultation from './pages/doctor/consultation/Consultation';
import DoctorProfile from './pages/doctor/profile/DoctorProfile';

import ReceptionistDashboard from './pages/receptionist/ReceptionistDashboard';
import AppointmentManager from './pages/receptionist/appointments/AppointmentManager';
import PatientRegistration from './pages/receptionist/patients/PatientRegistration';

import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/users/UserManagement';
import ReportManagement from './pages/admin/reports/ReportManagement';
import SystemSettings from './pages/admin/settings/SystemSettings';
import AnalyticsDashboard from './pages/admin/analytics/AnalyticsDashboard';

// Placeholder Components for Dashboards
import PatientDashboard from './pages/patient/PatientDashboard';


// Protected Route Component
const PrivateRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" />; // Or unauthorized page
    }

    return children;
};

const App = () => {
    return (
        <Router>
            <AuthProvider>
                <Routes>

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/" element={<Navigate to="/login" />} />

                    {/* Patient Routes */}
                    <Route
                        path="/patient/dashboard"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <PatientDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/book-appointment"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <BookAppointment />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/emergency"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <EmergencyBooking />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/history"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <PatientHistory />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/profile"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <PatientProfile />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/payments"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <Payments />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/notifications"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <Notifications />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/settings"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <AccountSettings />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/smartwatch"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <SmartwatchDemo />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/sos"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <SosDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/icu-beds"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <IcuBeds />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/patient/video-consultation"
                        element={
                            <PrivateRoute allowedRoles={['PATIENT']}>
                                <VideoConsultation />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/doctor/video-consultation"
                        element={
                            <PrivateRoute allowedRoles={['DOCTOR']}>
                                <VideoConsultation />
                            </PrivateRoute>
                        }
                    />

                    {/* Doctor Routes */}
                    <Route
                        path="/doctor/dashboard"
                        element={
                            <PrivateRoute allowedRoles={['DOCTOR']}>
                                <DoctorDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/doctor/queue"
                        element={
                            <PrivateRoute allowedRoles={['DOCTOR']}>
                                <LiveQueue />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/doctor/consultation/:id"
                        element={
                            <PrivateRoute allowedRoles={['DOCTOR']}>
                                <Consultation />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/doctor/profile"
                        element={
                            <PrivateRoute allowedRoles={['DOCTOR']}>
                                <DoctorProfile />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/doctor/schedule"
                        element={
                            <PrivateRoute allowedRoles={['DOCTOR']}>
                                {/* Placeholder for Schedule/Clinic Settings if separate component needed */}
                                <div className="layout-container"><h1>Schedule Management (Coming Soon)</h1></div>
                            </PrivateRoute>
                        }
                    />

                    {/* Receptionist Routes */}
                    <Route
                        path="/receptionist/dashboard"
                        element={
                            <PrivateRoute allowedRoles={['RECEPTIONIST']}>
                                <ReceptionistDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/receptionist/appointments"
                        element={
                            <PrivateRoute allowedRoles={['RECEPTIONIST']}>
                                <AppointmentManager />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/receptionist/patients"
                        element={
                            <PrivateRoute allowedRoles={['RECEPTIONIST']}>
                                <PatientRegistration />
                            </PrivateRoute>
                        }
                    />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <PrivateRoute allowedRoles={['ADMIN']}>
                                <AdminDashboard />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/admin/users"
                        element={
                            <PrivateRoute allowedRoles={['ADMIN']}>
                                <UserManagement />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/admin/settings"
                        element={
                            <PrivateRoute allowedRoles={['ADMIN']}>
                                <SystemSettings />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/admin/reports"
                        element={
                            <PrivateRoute allowedRoles={['ADMIN']}>
                                <ReportManagement />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/admin/analytics"
                        element={
                            <PrivateRoute allowedRoles={['ADMIN']}>
                                <AnalyticsDashboard />
                            </PrivateRoute>
                        }
                    />



                </Routes>
            </AuthProvider>
        </Router>
    );
};

export default App;

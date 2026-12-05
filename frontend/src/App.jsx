import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import Committee from './pages/Committee';
import Members from './pages/Members';
import Families from './pages/Families';
import Education from './pages/Education';
import Business from './pages/Business';
import Events from './pages/Events';
import News from './pages/News';
import Gallery from './pages/Gallery';
import Donation from './pages/Donation';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import AdminDashboard from './pages/AdminDashboard';
import MemberDashboard from './pages/MemberDashboard';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <NotificationProvider>
          <AuthProvider>
            <div className="min-h-screen flex flex-col bg-background text-on-background overflow-x-hidden">
              <Navbar />

              <main className="flex-1">
                <Routes>
                  {/* Public Pages: Home, Samaj Parichay (About), Contact */}
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/committee" element={<Committee />} />
                  <Route path="/contact" element={<Contact />} />

                  {/* Auth Pages */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/member/login" element={<Login />} />
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />

                  {/* Protected Community Pages (Require Login & Admin Approval) */}
                  <Route
                    path="/members"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Members />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/families"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Families />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/business"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Business />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/education"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Education />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/events"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Events />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/news"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <News />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/gallery"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Gallery />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/donations"
                    element={
                      <ProtectedRoute requireApproved={true}>
                        <Donation />
                      </ProtectedRoute>
                    }
                  />

                  {/* Protected Dashboards */}
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute requiredRole={['admin', 'super_admin']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <MemberDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Fallback 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>

              <Footer />
            </div>
          </AuthProvider>
        </NotificationProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

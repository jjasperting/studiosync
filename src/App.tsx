import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastProvider';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AdminUsersPage from './pages/AdminUsersPage';
import InstructorClassesPage from './pages/InstructorClassesPage';
import MemberFindClassesPage from './pages/MemberFindClassesPage';
import MemberMyClassesPage from './pages/MemberMyClassesPage';
import MemberNotificationsPage from './pages/MemberNotificationsPage';
import AdminAllClassesPage from './pages/AdminAllClassesPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ToastProvider>
          <div className="app-shell">
            <Navbar />
            <main className="app-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/admin/users" element={<AdminUsersPage />} />
                <Route path="/instructor/classes" element={<InstructorClassesPage />} />
                <Route path="/member/find" element={<MemberFindClassesPage />} />
                <Route path="/member/my-classes" element={<MemberMyClassesPage />} />
                <Route path="/member/notifications" element={<MemberNotificationsPage />} />
                <Route path="/admin/classes" element={<AdminAllClassesPage />} />
              </Routes>
            </main>
          </div>
        </ToastProvider>
      </AppProvider>
    </BrowserRouter>
  );
}

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';

import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import StudentsList from './pages/StudentsList';
import FacultyList from './pages/FacultyList';
import NoticesBoard from './pages/NoticesBoard';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="students" element={<StudentsList />} />
              <Route path="faculty" element={<FacultyList />} />
              <Route path="notices" element={<NoticesBoard />} />
              {/* Placeholders for other routes */}
              <Route path="*" element={<div className="flex h-full items-center justify-center text-muted-foreground">Module under development...</div>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

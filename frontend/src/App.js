import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import our pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import TVSimulation from './display/TVSimulation';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Entry Level (Public) */}
        <Route path="/" element={<Login />} />
        
        {/* Secure Zones (Locked with ProtectedRoute) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/receptionist" 
          element={
            <ProtectedRoute allowedRole="receptionist">
              <ReceptionistDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/doctor" 
          element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Physical Output Simulation (Public so TVs can access it without logging in) */}
        <Route path="/display/:tvId" element={<TVSimulation />} />
      </Routes>
    </Router>
  );
}

export default App;
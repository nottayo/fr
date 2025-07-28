import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, Link } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import ChatDetail from './pages/ChatDetail';
import UserManagement from './pages/UserManagement';

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return (
    <Router>
      <div style={{ background: '#181820', minHeight: '100vh', color: '#f3f3f3' }}>
        <nav style={{ padding: 16, borderBottom: '1px solid #333', display: 'flex', gap: 16 }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Dashboard</Link>
          <Link to="/users" style={{ color: '#fff', textDecoration: 'none' }}>User Management</Link>
          <button onClick={() => { setUser(null); }} style={{ marginLeft: 'auto', background: '#333', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 16px' }}>Logout</button>
        </nav>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat/:session_id" element={<ChatDetail />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

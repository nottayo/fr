import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchUsers = () => {
    axios.get('/api/users').then(res => setUsers(res.data));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const res = await axios.post('/api/users', { username, password });
      if (res.data.success) {
        setSuccess('User created!');
        setUsername(''); setPassword('');
        fetchUsers();
      } else {
        setError(res.data.error || 'Failed to create user');
      }
    } catch (err) {
      setError('Failed to create user');
    }
  };

  return (
    <div>
      <h2>User Management</h2>
      <form onSubmit={handleAddUser} style={{ marginBottom: 24, background: '#23232a', padding: 16, borderRadius: 8 }}>
        <div style={{ marginBottom: 12 }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: 10 }}>Add User</button>
        {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
        {success && <div style={{ color: 'green', marginTop: 8 }}>{success}</div>}
      </form>
      <h3>All Admin Users</h3>
      <table style={{ width: '100%', background: '#23232a', color: '#fff', borderRadius: 8, overflow: 'hidden' }}>
        <thead>
          <tr style={{ background: '#333' }}>
            <th style={{ padding: 8 }}>ID</th>
            <th style={{ padding: 8 }}>Username</th>
            <th style={{ padding: 8 }}>Google ID</th>
            <th style={{ padding: 8 }}>Created</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} style={{ borderBottom: '1px solid #444' }}>
              <td style={{ padding: 8 }}>{u.id}</td>
              <td style={{ padding: 8 }}>{u.username}</td>
              <td style={{ padding: 8 }}>{u.google_id || '-'}</td>
              <td style={{ padding: 8 }}>{u.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 
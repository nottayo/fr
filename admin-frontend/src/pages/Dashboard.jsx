import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/chats').then(res => {
      setSessions(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading chat sessions...</div>;

  return (
    <div>
      <h2>Chat Sessions</h2>
      <table style={{ width: '100%', background: '#23232a', color: '#fff', borderRadius: 8, overflow: 'hidden' }}>
        <thead>
          <tr style={{ background: '#333' }}>
            <th style={{ padding: 8 }}>Session ID</th>
            <th style={{ padding: 8 }}>Started</th>
            <th style={{ padding: 8 }}>Ended</th>
            <th style={{ padding: 8 }}>View</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map(s => (
            <tr key={s.session_id} style={{ borderBottom: '1px solid #444' }}>
              <td style={{ padding: 8 }}>{s.session_id}</td>
              <td style={{ padding: 8 }}>{s.started}</td>
              <td style={{ padding: 8 }}>{s.ended}</td>
              <td style={{ padding: 8 }}>
                <Link to={`/chat/${s.session_id}`} style={{ color: '#4fd1c5', textDecoration: 'underline' }}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 
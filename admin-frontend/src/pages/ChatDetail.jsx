import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function ChatDetail() {
  const { session_id } = useParams();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/chats/${session_id}`).then(res => {
      setMessages(res.data);
      setLoading(false);
    });
  }, [session_id]);

  if (loading) return <div>Loading chat history...</div>;

  return (
    <div>
      <h2>Chat Detail</h2>
      <Link to="/" style={{ color: '#4fd1c5', textDecoration: 'underline' }}>&larr; Back to sessions</Link>
      <div style={{ marginTop: 24, background: '#23232a', borderRadius: 8, padding: 16 }}>
        {messages.length === 0 && <div>No messages in this session.</div>}
        {messages.map((msg, i) => (
          <div key={msg.id || i} style={{ marginBottom: 16, padding: 12, borderRadius: 6, background: msg.sender === 'user' ? '#2d3748' : '#4fd1c5', color: msg.sender === 'user' ? '#fff' : '#222' }}>
            <div style={{ fontWeight: 'bold', marginBottom: 4 }}>{msg.sender === 'user' ? 'User' : 'Bot'} <span style={{ fontWeight: 'normal', color: '#aaa', fontSize: 12 }}>({msg.timestamp})</span></div>
            <div style={{ whiteSpace: 'pre-wrap' }}>{msg.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
} 
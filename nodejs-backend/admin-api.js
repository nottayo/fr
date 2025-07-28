const express = require('express');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const bcrypt = require('bcrypt');
const db = require('./db');
const path = require('path');

const app = express();
app.use(express.json());
app.use(session({
  store: new SQLiteStore({ db: 'admin.sqlite', dir: path.join(__dirname) }),
  secret: 'your-session-secret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Passport local strategy
passport.use(new LocalStrategy((username, password, done) => {
  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) return done(err);
    if (!user) return done(null, false, { message: 'Incorrect username.' });
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return done(null, false, { message: 'Incorrect password.' });
    return done(null, user);
  });
}));

// Passport Google strategy (replace with your Google credentials)
passport.use(new GoogleStrategy({
  clientID: 'GOOGLE_CLIENT_ID',
  clientSecret: 'GOOGLE_CLIENT_SECRET',
  callbackURL: '/api/auth/google/callback'
}, (accessToken, refreshToken, profile, done) => {
  db.get('SELECT * FROM users WHERE google_id = ?', [profile.id], (err, user) => {
    if (user) return done(null, user);
    // Create new user if not exist
    db.run('INSERT INTO users (username, google_id) VALUES (?, ?)', [profile.displayName, profile.id], function(err) {
      if (err) return done(err);
      db.get('SELECT * FROM users WHERE id = ?', [this.lastID], (err, user) => {
        return done(null, user);
      });
    });
  });
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => {
  db.get('SELECT * FROM users WHERE id = ?', [id], (err, user) => {
    done(err, user);
  });
});

// Auth endpoints
app.post('/api/auth/login', passport.authenticate('local'), (req, res) => {
  res.json({ success: true, user: req.user });
});

app.get('/api/auth/google', passport.authenticate('google', { scope: ['profile'] }));
app.get('/api/auth/google/callback', passport.authenticate('google', { failureRedirect: '/login' }), (req, res) => {
  res.redirect('/admin'); // or wherever your admin UI lives
});

// Admin create user (must be logged in as admin)
app.post('/api/users', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: 'Hash error' });
    db.run('INSERT INTO users (username, password_hash) VALUES (?, ?)', [username, hash], function(err) {
      if (err) return res.status(400).json({ error: 'User exists' });
      res.json({ success: true, id: this.lastID });
    });
  });
});

// List users (admin only)
app.get('/api/users', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  db.all('SELECT id, username, google_id, created_at FROM users', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(rows);
  });
});

// Chat log endpoints
app.get('/api/chats', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  db.all('SELECT DISTINCT session_id, MIN(timestamp) as started, MAX(timestamp) as ended FROM chats GROUP BY session_id ORDER BY started DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(rows);
  });
});

app.get('/api/chats/:session_id', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  db.all('SELECT * FROM chats WHERE session_id = ? ORDER BY timestamp ASC', [req.params.session_id], (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(rows);
  });
});

// Save chat message (to be called from your main chat logic)
app.post('/api/chats', (req, res) => {
  const { session_id, user_id, message, sender } = req.body;
  if (!session_id || !message || !sender) return res.status(400).json({ error: 'Missing fields' });
  db.run('INSERT INTO chats (session_id, user_id, message, sender) VALUES (?, ?, ?, ?)', [session_id, user_id || null, message, sender], function(err) {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json({ success: true, id: this.lastID });
  });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  req.logout(() => {
    res.json({ success: true });
  });
});

// Start server if run directly
if (require.main === module) {
  const PORT = process.env.ADMIN_PORT || 5050;
  app.listen(PORT, () => {
    console.log(`Admin API running on port ${PORT}`);
  });
}

module.exports = app; 
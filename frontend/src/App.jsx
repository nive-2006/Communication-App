import React from 'react';
import { Video, Shield, Monitor, FileUp } from 'lucide-react';

function App() {
  return (
    <div className="app-container" style={{ minHeight: '100vh', padding: '2rem' }}>
      <nav className="glass-panel animate-fade" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield color="#7c3aed" size={28} />
          <strong style={{ fontSize: '1.4rem' }}>Collab<span className="title-gradient">Space</span></strong>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn">Sign In</button>
          <button className="btn btn-primary">Join Room</button>
        </div>
      </nav>

      <main className="animate-fade" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: '4rem', animationDelay: '0.2s' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: '1.1', maxWidth: '800px' }}>
          Secure, Real-Time <br />
          <span className="title-gradient">Collaboration Platform</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', marginBottom: '3rem' }}>
          Experience peer-to-peer video conferencing, high-speed file sharing, and interactive whiteboards with end-to-end encryption.
        </p>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ padding: '2rem', width: '250px', textAlign: 'left' }}>
            <div style={{ background: 'rgba(124,58,237,0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1rem' }}>
              <Video color="#7c3aed" size={24} />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>HD Video Calls</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Crystal clear peer-to-peer video using WebRTC.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', width: '250px', textAlign: 'left' }}>
            <div style={{ background: 'rgba(59,130,246,0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1rem' }}>
              <Monitor color="#3b82f6" size={24} />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Screen Sharing</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Share your screen to collaborate on code or designs.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', width: '250px', textAlign: 'left' }}>
            <div style={{ background: 'rgba(16,185,129,0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1rem' }}>
              <FileUp color="#10b981" size={24} />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Secure Files</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Share files securely via WebRTC Data Channels.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

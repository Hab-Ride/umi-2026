// src/pages/Home.jsx
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#fff', color: '#111' }}>
      {/* Hero Section */}
      <div style={{
        backgroundColor: '#1e40af',
        color: 'white',
        textAlign: 'center',
        padding: '4rem 1rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          UMI 2026
        </h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 1.5rem' }}>
          Feeding families, empowering communities across Nigeria.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link
            to="/donor"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#22c55e',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}
          >
            Become a Donor
          </Link>
          <Link
            to="/volunteer"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}
          >
            Volunteer
          </Link>
        </div>
      </div>

      {/* Mission Section */}
      <div style={{ maxWidth: '800px', margin: '3rem auto', padding: '0 1rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Our Mission</h2>
        <p style={{ lineHeight: 1.6 }}>
          To alleviate hunger and foster sustainable community development through food aid, education, and volunteer engagement.
        </p>
      </div>

      {/* Impact Stats */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        flexWrap: 'wrap',
        margin: '3rem 1rem',
        padding: '2rem',
        backgroundColor: '#f9fafb',
        borderRadius: '8px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e40af' }}>1,200+</div>
          <div>Families Fed</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e40af' }}>85</div>
          <div>Volunteers</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e40af' }}>12</div>
          <div>Outreach Events</div>
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ maxWidth: '800px', margin: '3rem auto', padding: '0 1rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>What People Say</h2>
        <div style={{
          backgroundColor: '#f1f5f9',
          padding: '1.5rem',
          borderRadius: '8px',
          marginBottom: '1rem'
        }}>
          <p style={{ fontStyle: 'italic' }}>
            "UMI 2026 changed our community. My children now eat three meals a day."
          </p>
          <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>— Uncle Moses Initiative</p>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1e293b',
        color: 'white',
        textAlign: 'center',
        padding: '2rem 1rem',
        marginTop: '3rem'
      }}>
        <p>© 2025 UMI 2026. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem' }}>Lagos, Nigeria</p>
      </footer>
    </div>
  );
}
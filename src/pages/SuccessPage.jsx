// src/pages/SuccessPage.jsx
import { useNavigate } from 'react-router-dom';

export default function SuccessPage() {
  const navigate = useNavigate();
  
  return (
    <div style={{ textAlign: 'center', padding: '3rem' }}>
      <h1>Thank You!</h1>
      <p>Your submission has been received.</p>
      <button
        onClick={() => navigate('/')}
        style={{
          marginTop: '1.5rem',
          padding: '0.5rem 1.5rem',
          backgroundColor: '#1f2937',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Return Home
      </button>
    </div>
  );
}
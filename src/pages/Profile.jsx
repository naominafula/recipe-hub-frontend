import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <Navbar onSearch={() => {}} />
      <main className="main-container">
        <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h1 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>👤 My Profile</h1>
            
            {user ? (
              <div>
                <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#666', fontWeight: '500' }}>Username</label>
                    <p style={{ fontSize: '1.1rem', fontWeight: '600', margin: '0.3rem 0 0 0' }}>{user.username || 'N/A'}</p>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#666', fontWeight: '500' }}>Email</label>
                    <p style={{ fontSize: '1.1rem', fontWeight: '600', margin: '0.3rem 0 0 0' }}>{user.email || 'N/A'}</p>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.9rem', color: '#666', fontWeight: '500' }}>User ID</label>
                    <p style={{ fontSize: '0.95rem', color: '#999', margin: '0.3rem 0 0 0' }}>#{user.id || 'N/A'}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button
                    onClick={handleLogout}
                    style={{
                      flex: 1,
                      padding: '0.8rem',
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#c82333'}
                    onMouseOut={(e) => e.target.style.background = '#dc3545'}
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <p style={{ color: '#999', marginBottom: '1rem' }}>Loading profile...</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Profile;
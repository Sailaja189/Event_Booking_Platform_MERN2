import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/login');
  };

  // Hide navbar on login and register pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  // Don't show navbar if user is not logged in
  if (!user) {
    return null;
  }

  return (
    <nav className="navbar">
      <Link to="/dashboard" style={{ textDecoration: 'none' }}>
        <h1>🎫 EventBook</h1>
      </Link>

      <div className="nav-links">
        <Link to="/events">Events</Link>
        <Link to="/dashboard">Dashboard</Link>
        {user.role === 'organizer' && (
          <Link to="/create-event">Create Event</Link>
        )}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            style={{ 
              color: '#ffd700', 
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            👤 {user.name}
          </button>
          {showProfileMenu && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '0.5rem',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              minWidth: '200px',
              zIndex: 1000
            }}>
              <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                <p style={{ fontWeight: 'bold', color: '#333', marginBottom: '0.25rem' }}>{user.name}</p>
                <p style={{ fontSize: '0.85rem', color: '#666' }}>{user.email}</p>
                <p style={{ fontSize: '0.85rem', color: '#f5576c', marginTop: '0.25rem' }}>Role: {user.role}</p>
              </div>
              <button 
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0 0 8px 8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.target.style.opacity = '0.9'}
                onMouseOut={(e) => e.target.style.opacity = '1'}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

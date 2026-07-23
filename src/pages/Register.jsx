import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address (e.g., name@example.com)';
    } else if (formData.email.includes(',')) {
      newErrors.email = 'Email should not contain commas';
    } else if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    // Password confirmation
    if (formData.password !== formData.password2) {
      newErrors.password2 = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setSuccess('');
    
    try {
      // Send registration data to backend
      const response = await api.post('/register/', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        password2: formData.password2,
      });
      
      setSuccess('Registration successful! Redirecting to login...');
      
      // Clear form
      setFormData({
        username: '',
        email: '',
        password: '',
        password2: '',
      });
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (err) {
      // Handle backend validation errors
      if (err.response?.data) {
        const backendErrors = err.response.data;
        const newErrors = {};
        
        // Map backend errors to form fields
        if (backendErrors.username) {
          newErrors.username = backendErrors.username.join(' ');
        }
        if (backendErrors.email) {
          newErrors.email = backendErrors.email.join(' ');
        }
        if (backendErrors.password) {
          newErrors.password = backendErrors.password.join(' ');
        }
        if (backendErrors.password2) {
          newErrors.password2 = backendErrors.password2.join(' ');
        }
        if (backendErrors.non_field_errors) {
          newErrors.general = backendErrors.non_field_errors.join(' ');
        }
        
        setErrors(newErrors);
      } else {
        setErrors({ general: 'Registration failed. Please try again.' });
      }
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar onSearch={() => {}} />
      
      <div className="main-container" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
        padding: '2rem'
      }}>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          maxWidth: '450px',
          width: '100%'
        }}>
          <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>📝 Create Account</h1>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
            Join Recipe Hub today
          </p>

          {/* Success Message */}
          {success && (
            <div style={{
              background: '#d4edda',
              color: '#155724',
              padding: '0.8rem',
              borderRadius: '8px',
              marginBottom: '1rem',
              border: '1px solid #c3e6cb'
            }}>
              {success}
            </div>
          )}

          {/* General Error */}
          {errors.general && (
            <div style={{
              background: '#f8d7da',
              color: '#721c24',
              padding: '0.8rem',
              borderRadius: '8px',
              marginBottom: '1rem',
              border: '1px solid #f5c6cb'
            }}>
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username Field */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: '500' }}>
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: `2px solid ${errors.username ? '#dc3545' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
              />
              {errors.username && (
                <div style={{ color: '#dc3545', fontSize: '0.85rem', marginTop: '0.3rem' }}>
                  {errors.username}
                </div>
              )}
            </div>

            {/* Email Field */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: '500' }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: `2px solid ${errors.email ? '#dc3545' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
              />
              {errors.email && (
                <div style={{ color: '#dc3545', fontSize: '0.85rem', marginTop: '0.3rem' }}>
                  {errors.email}
                </div>
              )}
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: '500' }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Choose a password (min 8 characters)"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: `2px solid ${errors.password ? '#dc3545' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
              />
              {errors.password && (
                <div style={{ color: '#dc3545', fontSize: '0.85rem', marginTop: '0.3rem' }}>
                  {errors.password}
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: '500' }}>
                Confirm Password
              </label>
              <input
                type="password"
                name="password2"
                value={formData.password2}
                onChange={handleChange}
                placeholder="Confirm your password"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: `2px solid ${errors.password2 ? '#dc3545' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
              />
              {errors.password2 && (
                <div style={{ color: '#dc3545', fontSize: '0.85rem', marginTop: '0.3rem' }}>
                  {errors.password2}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.8rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'opacity 0.3s'
              }}
            >
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666' }}>
            Already have an account? <Link to="/login" style={{ color: '#667eea', textDecoration: 'none' }}>Login</Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Register;
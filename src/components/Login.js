import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.password) {
      setError('Please fill all fields!');
      return;
    }

    if (isLogin) {
      const users = JSON.parse(localStorage.getItem('users')) || {};
      
      if (!users[formData.username] || users[formData.username].password !== formData.password) {
        setError('Invalid username or password!');
        return;
      }
      
      localStorage.setItem('currentUser', formData.username);
      onLogin(formData.username);
    } else {
      if (!formData.confirmPassword) {
        setError('Please confirm your password!');
        return;
      }
      
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match!');
        return;
      }
      
      const users = JSON.parse(localStorage.getItem('users')) || {};
      
      if (users[formData.username]) {
        setError('Username already exists!');
        return;
      }
      
      users[formData.username] = { password: formData.password, createdAt: new Date().toISOString() };
      localStorage.setItem('users', JSON.stringify(users));
      
      alert('Account created successfully! Please login.');
      setIsLogin(true);
      setFormData({ username: '', password: '', confirmPassword: '' });
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="login-container">
      <div className="header">【SYSTEM LOGIN】</div>
      
      <form onSubmit={handleSubmit} className="form-section">
        <h3>{isLogin ? 'Enter the System' : 'Create Hunter Profile'}</h3>
        
        {error && <div className="error">{error}</div>}
        
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        
        {!isLogin && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        )}
        
        <button type="submit">
          {isLogin ? 'Login' : 'Create Account'}
        </button>
        
        <p>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            className="link"
          >
            {isLogin ? 'Register' : 'Login'}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
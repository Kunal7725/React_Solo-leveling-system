import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) setCurrentUser(user);
  }, []);

  const login = (username, password) => {
    if (!username || !password) {
      throw new Error('Please enter username and password!');
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    if (!users[username] || users[username].password !== password) {
      throw new Error('Invalid username or password!');
    }
    
    localStorage.setItem('currentUser', username);
    setCurrentUser(username);
  };

  const register = (username, password, confirmPassword) => {
    if (!username || !password) {
      throw new Error('Please fill all fields!');
    }
    
    if (password !== confirmPassword) {
      throw new Error('Passwords do not match!');
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    if (users[username]) {
      throw new Error('Username already exists!');
    }
    
    users[username] = { password, createdAt: new Date().toISOString() };
    localStorage.setItem('users', JSON.stringify(users));
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  return { currentUser, login, register, logout };
};
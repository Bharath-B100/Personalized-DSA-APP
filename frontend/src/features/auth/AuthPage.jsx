import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/authStore';

import toast from 'react-hot-toast';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();
  const { login, register, isLoading } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let success = false;
    
    if (isLogin) {
      success = await login(formData.email, formData.password);
    } else {
      success = await register(formData.username, formData.email, formData.password);
    }

    if (success) {
      // The ProtectedRoute or App.jsx will handle redirecting to /onboarding if profile is incomplete.
      navigate('/dashboard');
    } else {
      toast.error("Authentication failed.");
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  return (
    <Card className="text-center">
      <h2 className="text-gradient mb-2">{isLogin ? 'Welcome Back!' : 'Start Your Journey'}</h2>
      <p className="text-muted mb-6">Master DSA and clear your placements.</p>
      
      <form onSubmit={handleSubmit}>
        {!isLogin && <Input id="username" label="Username" placeholder="Enter username" value={formData.username} onChange={handleChange} required />}
        <Input id="email" label="Email" type="email" placeholder="Enter email" value={formData.email} onChange={handleChange} required />
        <Input id="password" label="Password" type="password" placeholder="Enter password" value={formData.password} onChange={handleChange} required />
        
        <Button type="submit" disabled={isLoading} className="w-full mt-4" style={{ width: '100%', marginTop: '1rem' }}>
          {isLoading ? 'Loading...' : (isLogin ? 'Log In' : 'Sign Up')}
        </Button>
      </form>

      <div style={{ marginTop: '1.5rem' }}>
        <button className="btn-ghost" onClick={() => setIsLogin(!isLogin)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
        </button>
      </div>
    </Card>
  );
};

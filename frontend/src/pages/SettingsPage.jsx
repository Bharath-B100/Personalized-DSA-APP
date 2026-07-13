import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';

export const SettingsPage = () => {
  const { user, profile, logout } = useAuthStore();

  return (
    <div>
      <h1 className="mb-4">Settings</h1>
      <Card style={{ maxWidth: '600px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Account</h3>
          <p><strong>Username:</strong> {user?.username}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>
        
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Study Preferences</h3>
          <p><strong>Skill Level:</strong> {profile?.skillLevel}</p>
          <p><strong>Daily Commitment:</strong> {profile?.dailyStudyMinutes} mins</p>
          <p><strong>Focus:</strong> {profile?.javaFocusLevel?.replace('_', ' ')}</p>
        </div>

        <Button variant="outline" onClick={logout} style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}>
          Logout
        </Button>
      </Card>
    </div>
  );
};

import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';
import { User, Mail, Target, Clock, GraduationCap, LogOut, Settings as SettingsIcon } from 'lucide-react';

const Row = ({ icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.85rem 0', borderBottom: '1px solid var(--border-color)' }}>
    <div style={{ width: 38, height: 38, borderRadius: 'var(--radius-md)', flexShrink: 0, background: 'rgba(45,212,191,0.12)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
      <div style={{ fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-word' }}>{value || '—'}</div>
    </div>
  </div>
);

export const SettingsPage = () => {
  const { user, profile, logout } = useAuthStore();

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '720px' }}>

      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <SettingsIcon size={26} color="var(--primary-color)" />
          <span className="text-gradient">Settings</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your account and study preferences.</p>
      </div>

      {/* Account */}
      <Card style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Account</h3>
        <Row icon={<User size={18} />} label="Username" value={user?.username} />
        <Row icon={<Mail size={18} />} label="Email" value={user?.email} />
      </Card>

      {/* Study Preferences */}
      <Card style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Study Preferences</h3>
        <Row icon={<GraduationCap size={18} />} label="Skill Level" value={profile?.skillLevel} />
        <Row icon={<Clock size={18} />} label="Daily Commitment" value={profile?.dailyStudyMinutes ? `${profile.dailyStudyMinutes} mins` : null} />
        <Row icon={<Target size={18} />} label="Focus" value={profile?.javaFocusLevel?.replace('_', ' ')} />
      </Card>

      {/* Danger zone */}
      <Card style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Sign out</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>End your current session on this device.</div>
        </div>
        <Button variant="danger" onClick={logout} style={{ gap: '0.5rem' }}>
          <LogOut size={16} /> Log Out
        </Button>
      </Card>
    </div>
  );
};

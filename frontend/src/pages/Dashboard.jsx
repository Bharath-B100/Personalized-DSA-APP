import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';
import { Flame, Star, Zap, Target, ChevronRight, Trophy, Lock } from 'lucide-react';

const Skeleton = ({ h = '80px', w = '100%', r = '12px' }) => (
  <div className="skeleton" style={{ height: h, width: w, borderRadius: r }} />
);

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loadUser } = useAuthStore();
  const [quests, setQuests]     = useState([]);
  const [nextTopic, setNextTopic] = useState(null);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/quests'),
      api.get('/progress/next-topic'),
    ]).then(([qRes, ntRes]) => {
      setQuests(qRes.data.quests || []);
      setNextTopic(ntRes.data.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const xpNeeded = user ? Math.floor(100 * Math.pow(user.level, 1.5)) : 100;
  const xpPct    = user ? Math.min(100, Math.round((user.xp / xpNeeded) * 100)) : 0;

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Skeleton h="48px" w="300px" r="8px" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <Skeleton h="180px" /><Skeleton h="180px" /><Skeleton h="180px" />
        </div>
        <Skeleton h="200px" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* ── Welcome Row ─────────────────────────────────── */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem' }}>
          Welcome back, <span className="text-gradient">{user?.username}</span> 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Keep the streak alive. Let's solve some problems today.</p>
      </div>

      {/* ── Stats Row ───────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        {/* Level + XP */}
        <Card style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(45,212,191,0.15), rgba(56,189,248,0.08))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Star size={20} fill="var(--primary-contrast)" color="var(--primary-contrast)" />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Level</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{user?.level ?? 1}</div>
            </div>
          </div>
          <div className="xp-bar-track">
            <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>{user?.xp ?? 0} XP</span><span>{xpNeeded} XP</span>
          </div>
        </Card>

        {/* Streak */}
        <Card style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.04))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(245,158,11,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Flame size={22} color="#f59e0b" fill={(user?.streak?.current > 0) ? '#f59e0b' : 'none'} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Day Streak</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f59e0b' }}>{user?.streak?.current ?? 0}</div>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
            Best: {user?.streak?.max ?? 0} days · Ice Blocks 🧊 ×{user?.iceBlocks ?? 0}
          </p>
        </Card>

        {/* Total XP */}
        <Card style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.04))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={22} color="#10b981" fill="#10b981" />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total XP</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981' }}>{user?.xp ?? 0}</div>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>Keep solving to climb the ranks!</p>
        </Card>
      </div>

      {/* ── Main Content ─────────────────────────────────── */}
      <div className="grid-responsive-2">

        {/* Up Next */}
        <Card style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Target size={16} /> Up Next For You
          </div>
          {nextTopic ? (
            <>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '99px', background: 'rgba(45,212,191,0.15)', color: 'var(--primary-color)', fontWeight: 600 }}>
                  {nextTopic.phase}
                </span>
              </div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>{nextTopic.title}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>{nextTopic.description}</p>
              <Button onClick={() => navigate(`/topic/${nextTopic._id}`)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Start Topic <ChevronRight size={16} />
              </Button>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              <Trophy size={40} style={{ marginBottom: '1rem', color: 'var(--warning-color)' }} />
              <p>You've completed all topics! 🎉</p>
            </div>
          )}
        </Card>

        {/* Daily Quests */}
        <Card style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Trophy size={16} /> Daily Quests
            </div>
            <button onClick={() => navigate('/quests')} style={{ background: 'none', border: 'none', color: 'var(--primary-color)', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600 }}>
              View All →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {quests.slice(0, 3).map(q => {
              const pct = Math.min(100, Math.round((q.currentAmount / q.targetAmount) * 100));
              return (
                <div key={q._id} style={{ padding: '0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', border: q.isCompleted ? '1px solid rgba(16,185,129,0.3)' : '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.88rem', color: q.isCompleted ? 'var(--success-color)' : 'var(--text-primary)' }}>{q.title}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--warning-color)', fontWeight: 700 }}>+{q.xpReward} XP</span>
                  </div>
                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${pct}%`, background: q.isCompleted ? 'var(--success-color)' : undefined }} />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>{q.currentAmount} / {q.targetAmount}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* ── Quick Nav ─────────────────────────────────────── */}
      <Card style={{ padding: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quick Navigation</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
          {[
            { label: 'View Roadmap', path: '/roadmap', icon: '🗺️' },
            { label: 'Daily Quests', path: '/quests', icon: '🏆' },
            { label: 'Bookmarks',    path: '/bookmarks', icon: '🔖' },
            { label: 'Settings',     path: '/settings', icon: '⚙️' },
          ].map(item => (
            <button key={item.path} onClick={() => navigate(item.path)}
              style={{ padding: '0.85rem', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem', transition: 'all 0.2s', textAlign: 'center' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(45,212,191,0.12)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{item.icon}</div>
              {item.label}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
};

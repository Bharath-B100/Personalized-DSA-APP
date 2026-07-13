import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import api from '../services/api';
import { Trophy, CheckCircle, Clock, Flame } from 'lucide-react';

const Skeleton = ({ h = '90px' }) => (
  <div className="skeleton" style={{ height: h, borderRadius: '12px' }} />
);

export const QuestsPage = () => {
  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchQuests = () => {
    api.get('/quests')
      .then(res => setQuests(res.data.quests || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchQuests(); }, []);

  const completed = quests.filter(q => q.isCompleted);
  const active    = quests.filter(q => !q.isCompleted);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Trophy size={28} color="#f59e0b" fill="#f59e0b" />
          <span className="text-gradient">Daily Quests</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Complete quests to earn XP and maintain your streak. Quests reset every day at midnight.</p>
      </div>

      {/* Progress Summary */}
      {!loading && (
        <Card style={{ padding: '1.25rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <CheckCircle size={22} color="var(--success-color)" />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--success-color)' }}>{completed.length}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Completed</div>
            </div>
          </div>
          <div style={{ width: 1, height: 40, background: 'var(--border-color)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Clock size={22} color="var(--warning-color)" />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--warning-color)' }}>{active.length}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>In Progress</div>
            </div>
          </div>
          <div style={{ width: 1, height: 40, background: 'var(--border-color)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <span>Daily Progress</span>
              <span>{completed.length} / {quests.length}</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: quests.length ? `${Math.round((completed.length / quests.length) * 100)}%` : '0%', background: 'linear-gradient(90deg, #f59e0b, #10b981)' }} />
            </div>
          </div>
        </Card>
      )}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Skeleton /><Skeleton /><Skeleton />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Active Quests */}
          {active.length > 0 && (
            <div>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Active</h2>
              {active.map(q => {
                const pct = Math.min(100, Math.round((q.currentAmount / q.targetAmount) * 100));
                return (
                  <Card key={q._id} style={{ padding: '1.25rem', marginBottom: '0.75rem', border: '1px solid rgba(45,212,191,0.25)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <div>
                        <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{q.title}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{q.description}</div>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 80 }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f59e0b' }}>+{q.xpReward} XP</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{q.currentAmount} / {q.targetAmount}</div>
                      </div>
                    </div>
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Completed Quests */}
          {completed.length > 0 && (
            <div>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Completed</h2>
              {completed.map(q => (
                <Card key={q._id} style={{ padding: '1.25rem', marginBottom: '0.75rem', opacity: 0.7, borderLeft: '3px solid var(--success-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <CheckCircle size={20} color="var(--success-color)" fill="rgba(16,185,129,0.2)" />
                      <span style={{ fontWeight: 600, textDecoration: 'line-through', color: 'var(--text-secondary)' }}>{q.title}</span>
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--success-color)' }}>+{q.xpReward} XP ✓</span>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {quests.length === 0 && (
            <Card style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Flame size={48} style={{ marginBottom: '1rem', opacity: 0.4 }} />
              <p>No quests available. Check back after logging in again.</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};

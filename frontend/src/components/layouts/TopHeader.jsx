import React from 'react';
import { Flame, Zap, Star } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

export const TopHeader = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const xpNeeded = user ? Math.floor(100 * Math.pow(user.level, 1.5)) : 100;
  const xpPct    = user ? Math.min(100, Math.round((user.xp / xpNeeded) * 100)) : 0;
  
  return (
    <header className="glass-panel" style={{ margin: '1rem 1rem 1rem 0', padding: '0.75rem 1.5rem', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1.5rem' }}>
      
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>

          {/* Ice Blocks */}
          {user.iceBlocks > 0 && (
            <div title={`${user.iceBlocks} Ice Block(s) - protects your streak!`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'default' }}>
              {Array.from({ length: user.iceBlocks }).map((_, i) => (
                <span key={i} style={{ fontSize: '1.1rem' }}>🧊</span>
              ))}
            </div>
          )}

          {/* Streak */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: user.streak.current > 0 ? '#f59e0b' : 'var(--text-muted)', cursor: 'default' }}
            title={`${user.streak.current} day streak · Best: ${user.streak.max}`}>
            <Flame size={20} fill={user.streak.current > 0 ? '#f59e0b' : 'none'} />
            <span style={{ fontWeight: 800, fontSize: '1rem' }}>{user.streak.current}</span>
          </div>

          {/* XP + Level */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Star size={18} color="#818cf8" fill="#818cf8" />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '2px' }}>
                <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#818cf8' }}>Lv. {user.level}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{user.xp}/{xpNeeded}</span>
              </div>
              <div className="xp-bar-track" style={{ width: '100px', height: 5 }}>
                <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
              </div>
            </div>
          </div>

          {/* Total XP badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: 'rgba(16,185,129,0.12)', padding: '0.3rem 0.7rem', borderRadius: '99px' }}
            title="Total XP earned">
            <Zap size={14} color="#10b981" fill="#10b981" />
            <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#10b981' }}>{user.xp} XP</span>
          </div>
        </div>
      )}
    </header>
  );
};

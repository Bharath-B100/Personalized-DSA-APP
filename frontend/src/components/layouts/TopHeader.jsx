import React from 'react';
import { Flame, Zap, Star, Menu } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const TopHeader = ({ onMenuClick = () => {} }) => {
  const { user } = useAuthStore();
  const xpNeeded = user ? Math.floor(100 * Math.pow(user.level, 1.5)) : 100;
  const xpPct    = user ? Math.min(100, Math.round((user.xp / xpNeeded) * 100)) : 0;

  return (
    <header className="glass-panel" style={{ margin: '1rem 1.25rem', padding: '0.65rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>

      {/* Left: menu toggle (mobile) + brand (mobile) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
        <button className="menu-toggle" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <span className="text-gradient header-brand-mobile" style={{ fontWeight: 800, fontSize: '1.1rem' }}>
          GamiDSA
        </span>
      </div>

      {/* Right: stats */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>

          {/* Ice Blocks */}
          {user.iceBlocks > 0 && (
            <div title={`${user.iceBlocks} Ice Block(s) - protects your streak!`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'default' }}>
              {Array.from({ length: user.iceBlocks }).map((_, i) => (
                <span key={i} style={{ fontSize: '1.05rem' }}>🧊</span>
              ))}
            </div>
          )}

          {/* Streak */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: user.streak.current > 0 ? 'var(--warning-color)' : 'var(--text-muted)', cursor: 'default' }}
            title={`${user.streak.current} day streak · Best: ${user.streak.max}`}>
            <Flame size={20} fill={user.streak.current > 0 ? 'var(--warning-color)' : 'none'} />
            <span style={{ fontWeight: 800, fontSize: '1rem' }}>{user.streak.current}</span>
          </div>

          {/* XP + Level */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Star size={18} color="var(--accent-color)" fill="var(--accent-color)" />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '2px' }}>
                <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent-color)' }}>Lv. {user.level}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{user.xp}/{xpNeeded}</span>
              </div>
              <div className="xp-bar-track" style={{ width: '100px', height: 5 }}>
                <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
              </div>
            </div>
          </div>

          {/* Total XP badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: 'var(--success-glow)', padding: '0.3rem 0.7rem', borderRadius: '99px' }}
            title="Total XP earned">
            <Zap size={14} color="var(--success-color)" fill="var(--success-color)" />
            <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--success-color)' }}>{user.xp} XP</span>
          </div>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, Code2, Bookmark, Settings, Trophy, LogOut, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const Sidebar = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const { user, logout } = useAuthStore();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Roadmap',   path: '/roadmap',   icon: <Map size={18} /> },
    { name: 'Quests',    path: '/quests',    icon: <Trophy size={18} /> },
    { name: 'Bookmarks', path: '/bookmarks', icon: <Bookmark size={18} /> },
    { name: 'Settings',  path: '/settings',  icon: <Settings size={18} /> },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const xpNeeded = user ? Math.floor(100 * Math.pow(user.level, 1.5)) : 100;
  const xpPct    = user ? Math.min(100, Math.round((user.xp / xpNeeded) * 100)) : 0;

  return (
    <aside className="glass-panel" style={{ width: '240px', minWidth: '240px', height: '100%', margin: '1rem 0 1rem 1rem', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Logo */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em' }}>GamiDSA</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', margin: '0.25rem 0 0', fontWeight: 500 }}>DSA · Java · Placement</p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0.75rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', overflowY: 'auto' }}>
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link key={item.name} to={item.path}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-md)',
                color: active ? 'white' : 'var(--text-secondary)',
                background: active ? 'linear-gradient(135deg, var(--primary-color), #4f46e5)' : 'transparent',
                textDecoration: 'none', fontWeight: active ? 700 : 500,
                fontSize: '0.9rem', transition: 'all 0.2s',
                boxShadow: active ? '0 4px 12px rgba(99,102,241,0.3)' : 'none',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              {item.icon}
              <span style={{ flex: 1 }}>{item.name}</span>
              {active && <ChevronRight size={14} />}
            </Link>
          );
        })}
      </nav>

      {/* User Info Footer */}
      {user && (
        <div style={{ padding: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(99,102,241,0.08)', borderRadius: 'var(--radius-md)', marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                {user.username.substring(0, 2).toUpperCase()}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.username}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Level {user.level} · {user.xp} XP</div>
              </div>
            </div>
            <div className="xp-bar-track" style={{ height: 4 }}>
              <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
            </div>
          </div>

          <button onClick={handleLogout}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0.9rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', borderRadius: 'var(--radius-md)', fontWeight: 500, fontSize: '0.88rem', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = 'var(--danger-color)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
            <LogOut size={17} /> Log Out
          </button>
        </div>
      )}
    </aside>
  );
};

import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, Bookmark, Settings, Trophy, LogOut, ChevronRight, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const Sidebar = ({ open = false, onClose = () => {} }) => {
  const location = useLocation();
  const navigate = useNavigate();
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
    <aside className={`glass-panel app-sidebar ${open ? 'open' : ''}`}>

      {/* Logo */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div>
          <h2 className="text-gradient" style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.02em' }}>GamiDSA</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', margin: '0.25rem 0 0', fontWeight: 500 }}>DSA · Java · Placement</p>
        </div>
        <button
          className="menu-toggle"
          onClick={onClose}
          aria-label="Close menu"
          style={{ width: '2.1rem', height: '2.1rem' }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', overflowY: 'auto' }}>
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link key={item.name} to={item.path} className={`sidebar-nav-link ${active ? 'active' : ''}`}>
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
          <div style={{ padding: '0.75rem', background: 'rgba(45, 212, 191, 0.08)', borderRadius: 'var(--radius-md)', marginBottom: '0.5rem', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', color: 'var(--primary-contrast)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                {user.username.substring(0, 2).toUpperCase()}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.username}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Level {user.level} · {user.xp} XP</div>
              </div>
            </div>
            <div className="xp-bar-track" style={{ height: 5 }}>
              <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
            </div>
          </div>

          <button onClick={handleLogout} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'flex-start', gap: '0.75rem', fontWeight: 500 }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--danger-glow)'; e.currentTarget.style.color = 'var(--danger-color)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
            <LogOut size={17} /> Log Out
          </button>
        </div>
      )}
    </aside>
  );
};

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import api from '../services/api';
import toast from 'react-hot-toast';
import { Bookmark, Code2, ChevronRight, BookmarkX } from 'lucide-react';

const Skeleton = ({ h = '80px' }) => (
  <div className="skeleton" style={{ height: h, borderRadius: '12px' }} />
);

export const BookmarksPage = () => {
  const navigate = useNavigate();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [filter, setFilter]       = useState('All');

  useEffect(() => {
    api.get('/bookmarks')
      .then(res => setBookmarks(res.data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRemove = async (problemId) => {
    try {
      await api.delete(`/bookmarks/${problemId}`);
      setBookmarks(prev => prev.filter(b => b.problemId?._id !== problemId));
      toast.success('Bookmark removed');
    } catch {
      toast.error('Failed to remove bookmark');
    }
  };

  const filtered = filter === 'All'
    ? bookmarks
    : bookmarks.filter(b => b.problemId?.difficulty === filter);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Bookmark size={26} color="var(--primary-color)" fill="var(--primary-color)" />
          <span className="text-gradient">Bookmarks</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Problems you've saved for later review. ({bookmarks.length} total)</p>
      </div>

      {/* Filter Tabs */}
      <div className="scroll-x">
        {['All', 'Easy', 'Medium', 'Hard'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '0.4rem 1.1rem', borderRadius: '99px', border: '1px solid var(--border-color)', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0,
              background: filter === f ? 'var(--primary-color)' : 'rgba(255,255,255,0.06)',
              color: filter === f ? 'var(--primary-contrast)' : 'var(--text-secondary)' }}>
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Skeleton /><Skeleton /><Skeleton />
        </div>
      ) : filtered.length === 0 ? (
        <Card style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Bookmark size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
          <p style={{ fontWeight: 600 }}>No bookmarks yet.</p>
          <p style={{ fontSize: '0.88rem', marginTop: '0.5rem' }}>While solving problems, click the bookmark icon to save them here.</p>
        </Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.map(bm => {
            const p = bm.problemId;
            if (!p) return null;
            const diffClass = { Easy: 'badge-easy', Medium: 'badge-medium', Hard: 'badge-hard' }[p.difficulty];
            return (
              <Card key={bm._id} style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(45,212,191,0.45)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: 0 }} onClick={() => navigate(`/problem/${p._id}`)}>
                  <div style={{ width: 40, height: 40, borderRadius: '10px', flexShrink: 0, background: 'rgba(45,212,191,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Code2 size={20} color="var(--primary-color)" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{p.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>+{p.xpReward} XP</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className={diffClass}>{p.difficulty}</span>
                  <button onClick={e => { e.stopPropagation(); handleRemove(p._id); }}
                    title="Remove bookmark"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem', borderRadius: '6px', color: 'var(--text-muted)', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.target.style.color = 'var(--danger-color)'; e.target.style.background = 'rgba(239,68,68,0.1)'; }}
                    onMouseLeave={e => { e.target.style.color = 'var(--text-muted)'; e.target.style.background = 'none'; }}>
                    <BookmarkX size={18} />
                  </button>
                  <ChevronRight size={18} color="var(--text-muted)" style={{ cursor: 'pointer' }} onClick={() => navigate(`/problem/${p._id}`)} />
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

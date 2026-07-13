import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import api from '../services/api';
import toast from 'react-hot-toast';
import { CheckCircle, Code2, BookOpen, ChevronRight, Award } from 'lucide-react';

const Skeleton = ({ h = '60px', w = '100%' }) => (
  <div className="skeleton" style={{ height: h, width: w, borderRadius: '10px' }} />
);

export const TopicDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [topic, setTopic]       = useState(null);
  const [problems, setProblems] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get(`/topics/${id}`),
      api.get(`/problems/topic/${id}`),
      api.get('/progress'),
    ]).then(([tRes, pRes, prRes]) => {
      setTopic(tRes.data.data);
      setProblems(pRes.data.data || []);
      setProgress(prRes.data.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleMarkComplete = async () => {
    setCompleting(true);
    try {
      const res = await api.post(`/progress/topic/${id}/complete`);
      setProgress(res.data.data);
      const g = res.data.gamification;
      toast.success(`Topic complete! +${g?.earnedXP ?? 5} XP earned! 🎉`);
    } catch (err) {
      toast.error('Failed to mark topic as complete');
    }
    setCompleting(false);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Skeleton h="120px" />
        <Skeleton h="60px" />
        <Skeleton h="60px" />
        <Skeleton h="60px" />
      </div>
    );
  }

  if (!topic) return <div style={{ padding: '2rem', color: 'var(--text-muted)' }}>Topic not found.</div>;

  const isCompleted = progress?.completedTopics?.some(tid => tid.toString() === id);
  const phaseColor = { Beginner: '#34d399', Intermediate: '#f59e0b', Advanced: '#fb7185' }[topic.phase] || 'var(--primary-color)';
  const criticalityMap = { Highest: '🔥 Must Know', High: '⚡ Very Important', Medium: '📘 Important', Low: '📎 Good to Know' };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header */}
      <Card style={{ padding: '1.75rem', background: 'linear-gradient(135deg, rgba(45,212,191,0.1), rgba(56,189,248,0.05))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ padding: '0.2rem 0.7rem', borderRadius: '99px', background: `${phaseColor}20`, color: phaseColor, fontSize: '0.78rem', fontWeight: 700 }}>{topic.phase}</span>
              <span style={{ padding: '0.2rem 0.7rem', borderRadius: '99px', background: 'rgba(245,158,11,0.15)', color: '#f59e0b', fontSize: '0.78rem', fontWeight: 600 }}>{criticalityMap[topic.placementCriticality]}</span>
              {isCompleted && <span style={{ padding: '0.2rem 0.7rem', borderRadius: '99px', background: 'rgba(16,185,129,0.15)', color: '#10b981', fontSize: '0.78rem', fontWeight: 600 }}>✅ Completed</span>}
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>{topic.title}</h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '600px' }}>{topic.description}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Button onClick={() => navigate('/roadmap')} variant="secondary">← Roadmap</Button>
            {!isCompleted && (
              <Button onClick={handleMarkComplete} disabled={completing}
                style={{ background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={16} />{completing ? 'Saving...' : 'Mark Complete'}
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Problems List */}
      <div>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Code2 size={18} /> Practice Problems ({problems.length})
        </h2>

        {problems.length === 0 ? (
          <Card style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <BookOpen size={40} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>No problems added for this topic yet.</p>
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {problems.map((p, idx) => {
              const solved = progress?.completedProblems?.some(pid => pid.toString() === p._id.toString());
              const diffClass = { Easy: 'badge-easy', Medium: 'badge-medium', Hard: 'badge-hard' }[p.difficulty];
              return (
                <Card key={p._id}
                  onClick={() => navigate(`/problem/${p._id}`)}
                  style={{ padding: '1rem 1.25rem', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderLeft: solved ? '3px solid var(--success-color)' : '3px solid transparent' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: solved ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, color: solved ? 'var(--success-color)' : 'var(--text-muted)' }}>
                      {solved ? '✓' : idx + 1}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>+{p.xpReward} XP</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className={diffClass}>{p.difficulty}</span>
                    <ChevronRight size={18} color="var(--text-muted)" />
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CheckCircle, Lock, ChevronRight, Flame } from 'lucide-react';

const Skeleton = ({ h = '80px' }) => (
  <div className="skeleton" style={{ height: h, borderRadius: '12px' }} />
);

export const RoadmapPage = () => {
  const navigate = useNavigate();
  const [topicsByPhase, setTopicsByPhase] = useState({ Beginner: [], Intermediate: [], Advanced: [] });
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/topics'),
      api.get('/progress'),
    ]).then(([tRes, pRes]) => {
      const grouped = { Beginner: [], Intermediate: [], Advanced: [] };
      (tRes.data.data || []).forEach(topic => {
        if (grouped[topic.phase]) grouped[topic.phase].push(topic);
      });
      setTopicsByPhase(grouped);
      setProgress(pRes.data.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const completedIds = new Set((progress?.completedTopics || []).map(id => id.toString()));
  const totalTopics  = Object.values(topicsByPhase).flat().length;
  const doneCount    = completedIds.size;

  const phaseColors = { Beginner: { accent: '#10b981', bg: 'rgba(16,185,129,0.1)' }, Intermediate: { accent: '#f59e0b', bg: 'rgba(245,158,11,0.1)' }, Advanced: { accent: '#ef4444', bg: 'rgba(239,68,68,0.1)' } };
  const critIcon = { Highest: '🔥', High: '⚡', Medium: '📘', Low: '📎' };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Skeleton h="48px" />
        <Skeleton h="80px" />
        <Skeleton h="80px" />
        <Skeleton h="80px" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem' }}>
          🗺️ <span className="text-gradient">Learning Roadmap</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Your structured path from Beginner to Placement-Ready.</p>
      </div>

      {/* Overall Progress */}
      <Card style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
          <span style={{ fontWeight: 700 }}>Overall Progress</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{doneCount} / {totalTopics} Topics</span>
        </div>
        <div className="progress-bar-track" style={{ height: 10 }}>
          <div className="progress-bar-fill" style={{ width: totalTopics ? `${Math.round((doneCount / totalTopics) * 100)}%` : '0%' }} />
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{totalTopics ? Math.round((doneCount / totalTopics) * 100) : 0}% complete</div>
      </Card>

      {/* Phase Sections */}
      {['Beginner', 'Intermediate', 'Advanced'].map(phase => {
        const topics = topicsByPhase[phase];
        const color  = phaseColors[phase];
        const phaseDone = topics.filter(t => completedIds.has(t._id.toString())).length;

        return (
          <div key={phase}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 4, height: 28, borderRadius: '2px', background: color.accent }} />
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: color.accent }}>{phase}</h2>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{phaseDone}/{topics.length} done</span>
              </div>
              <div style={{ width: 80 }}>
                <div className="progress-bar-track" style={{ height: 6 }}>
                  <div className="progress-bar-fill" style={{ width: topics.length ? `${Math.round((phaseDone / topics.length) * 100)}%` : '0%', background: color.accent }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {topics.map((topic, idx) => {
                const done   = completedIds.has(topic._id.toString());
                const locked = false; // Could add prerequisite logic later

                return (
                  <Card key={topic._id}
                    onClick={() => !locked && navigate(`/topic/${topic._id}`)}
                    style={{
                      padding: '1rem 1.25rem', cursor: locked ? 'not-allowed' : 'pointer',
                      opacity: locked ? 0.5 : 1, transition: 'all 0.2s',
                      borderLeft: done ? `3px solid ${color.accent}` : '3px solid transparent',
                      background: done ? `${color.bg}` : undefined,
                    }}
                    onMouseEnter={e => { if (!locked) e.currentTarget.style.transform = 'translateX(4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: 34, height: 34, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: done ? `${color.accent}25` : 'rgba(255,255,255,0.06)',
                          color: done ? color.accent : 'var(--text-muted)', fontWeight: 800, fontSize: '0.88rem' }}>
                          {done ? <CheckCircle size={18} /> : locked ? <Lock size={16} /> : idx + 1}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{topic.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{topic.description.substring(0, 70)}...</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                        <span title={`Placement Criticality: ${topic.placementCriticality}`} style={{ fontSize: '1.1rem' }}>{critIcon[topic.placementCriticality]}</span>
                        {!locked && <ChevronRight size={18} color="var(--text-muted)" />}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

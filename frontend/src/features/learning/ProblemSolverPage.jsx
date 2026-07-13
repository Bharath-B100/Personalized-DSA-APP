import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import Editor from '@monaco-editor/react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/authStore';
import { Bookmark, BookmarkCheck, ChevronLeft, Play, CheckCheck, RefreshCw } from 'lucide-react';

export const ProblemSolverPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loadUser } = useAuthStore();

  const [problem, setProblem]       = useState(null);
  const [code, setCode]             = useState('');
  const [loading, setLoading]       = useState(true);
  const [executing, setExecuting]   = useState(false);
  const [result, setResult]         = useState(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [activeTab, setActiveTab]   = useState('description'); // description | examples

  useEffect(() => {
    api.get(`/problems/${id}`)
      .then(res => {
        const p = res.data.data;
        setProblem(p);
        setCode(p.starterCode || '');
        setBookmarked(p.isBookmarked || false);
      })
      .catch(err => {
        console.warn('Problem not found, no fallback available:', err);
        toast.error('Problem not found.');
        navigate('/roadmap');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async () => {
    if (!code.trim()) return toast.error('Write some code first!');
    setExecuting(true);
    setResult(null);
    try {
      const res = await api.post(`/problems/${id}/submit`, { code });
      setResult(res.data);
      const d = res.data.data;
      if (d.isAccepted) {
        toast.success(`✅ Accepted! +${res.data.gamification?.earnedXP ?? d.xpReward} XP 🎉`, { duration: 4000 });
        // Refresh user data in header
        await loadUser();
      } else {
        toast.error(`❌ Wrong Answer — ${d.testCasesPassed}/${d.totalTestCases} tests passed`);
      }
    } catch (err) {
      toast.error('Execution failed. Check your code.');
      setResult({ data: { error: err.message, isAccepted: false, testCasesPassed: 0, totalTestCases: 0 } });
    }
    setExecuting(false);
  };

  const handleBookmark = async () => {
    try {
      if (bookmarked) {
        await api.delete(`/bookmarks/${id}`);
        setBookmarked(false);
        toast.success('Bookmark removed');
      } else {
        await api.post(`/bookmarks/${id}`);
        setBookmarked(true);
        toast.success('Bookmarked! 🔖');
      }
    } catch {
      toast.error('Failed to update bookmark');
    }
  };

  const handleReset = () => {
    if (problem?.starterCode) setCode(problem.starterCode);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '85vh', gap: '1rem' }}>
        <div className="skeleton glass-panel" style={{ flex: '1 1 40%' }} />
        <div className="skeleton glass-panel" style={{ flex: '1 1 60%' }} />
      </div>
    );
  }

  if (!problem) return null;

  const difficultyColor = { Easy: 'var(--success-color)', Medium: 'var(--warning-color)', Hard: 'var(--danger-color)' }[problem.difficulty] || 'var(--text-muted)';
  const diffClass = { Easy: 'badge-easy', Medium: 'badge-medium', Hard: 'badge-hard' }[problem.difficulty];

  const visibleTestCases = (problem.testCases || []).filter(tc => !tc.isHidden);

  return (
    <div style={{ display: 'flex', height: '86vh', gap: '1rem', marginTop: '-0.5rem' }}>

      {/* ── LEFT: Problem Description ──────────────────────────── */}
      <div className="glass-panel" style={{ flex: '1 1 42%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => navigate(-1)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, fontSize: '0.88rem' }}>
            <ChevronLeft size={18} /> Back
          </button>
          <button onClick={handleBookmark}
            style={{ background: bookmarked ? 'rgba(99,102,241,0.15)' : 'none', border: 'none', cursor: 'pointer', color: bookmarked ? '#818cf8' : 'var(--text-secondary)', padding: '0.4rem 0.8rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s' }}>
            {bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            {bookmarked ? 'Saved' : 'Save'}
          </button>
        </div>

        {/* Title Area */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.6rem' }}>{problem.title}</h2>
          <span className={diffClass}>{problem.difficulty}</span>
          <span style={{ marginLeft: '0.5rem', fontSize: '0.78rem', color: 'var(--warning-color)', fontWeight: 600 }}>+{problem.xpReward} XP</span>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--border-color)' }}>
          {['description', 'examples'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ padding: '0.6rem 1.25rem', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', textTransform: 'capitalize', transition: 'all 0.2s',
                color: activeTab === tab ? 'var(--primary-color)' : 'var(--text-muted)',
                borderBottom: activeTab === tab ? '2px solid var(--primary-color)' : '2px solid transparent' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {activeTab === 'description' && (
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
              {problem.description}
            </div>
          )}
          {activeTab === 'examples' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {visibleTestCases.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No public examples available.</p>}
              {visibleTestCases.map((tc, i) => (
                <div key={i} style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '10px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
                  <div style={{ marginBottom: '0.5rem' }}><span style={{ color: 'var(--text-muted)' }}>Input:</span><br />{tc.input}</div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Expected Output:</span><br /><span style={{ color: 'var(--success-color)' }}>{tc.expectedOutput}</span></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── RIGHT: Editor + Console ─────────────────────────────── */}
      <div style={{ flex: '1 1 58%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>

        {/* Editor Panel */}
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '0.6rem 1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Java · Piston Sandbox</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={handleReset} title="Reset to starter code"
                style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '0.3rem 0.6rem', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem' }}>
                <RefreshCw size={14} /> Reset
              </button>
              <Button onClick={handleSubmit} disabled={executing}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', fontSize: '0.88rem',
                  background: executing ? 'rgba(99,102,241,0.4)' : 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
                {executing ? <><RefreshCw size={15} style={{ animation: 'spin 1s linear infinite' }} /> Running...</>
                           : <><Play size={15} fill="white" /> Run & Submit</>}
              </Button>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <Editor
              height="100%"
              defaultLanguage="java"
              theme="vs-dark"
              value={code}
              onChange={val => setCode(val || '')}
              options={{ minimap: { enabled: false }, fontSize: 14, padding: { top: 16 }, scrollBeyondLastLine: false, fontFamily: 'JetBrains Mono, monospace' }}
            />
          </div>
        </div>

        {/* Console / Results Panel */}
        <div className="glass-panel" style={{ height: '220px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '0.6rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Execution Console
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
            {!result && !executing && (
              <span style={{ color: 'var(--text-muted)' }}>▶ Click "Run & Submit" to execute your code against all test cases.</span>
            )}
            {executing && (
              <span style={{ color: 'var(--accent-color)' }}>⟳ Sending to Piston sandbox...</span>
            )}
            {result && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, color: result.data.isAccepted ? 'var(--success-color)' : 'var(--danger-color)', fontSize: '1rem' }}>
                    {result.data.isAccepted ? '✅ Accepted' : '❌ Wrong Answer'}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    {result.data.testCasesPassed}/{result.data.totalTestCases} test cases passed · {result.data.executionTimeMs}ms
                  </span>
                  {result.gamification && (
                    <span style={{ color: 'var(--warning-color)', fontWeight: 700 }}>+{result.gamification.earnedXP} XP</span>
                  )}
                </div>

                {result.data.error && (
                  <div style={{ color: 'var(--danger-color)', background: 'rgba(239,68,68,0.08)', padding: '0.75rem', borderRadius: '6px', whiteSpace: 'pre-wrap', marginBottom: '0.5rem' }}>
                    {result.data.error}
                  </div>
                )}

                {result.data.failedTestCase && (
                  <div style={{ background: 'rgba(239,68,68,0.06)', padding: '0.75rem', borderRadius: '6px', border: '1px solid rgba(239,68,68,0.2)' }}>
                    <div style={{ color: 'var(--warning-color)', fontWeight: 700, marginBottom: '0.5rem' }}>Failed Test Case:</div>
                    <div>Input: <span style={{ color: 'var(--text-secondary)' }}>{result.data.failedTestCase.input}</span></div>
                    <div>Expected: <span style={{ color: 'var(--success-color)' }}>{result.data.failedTestCase.expectedOutput}</span></div>
                    <div>Got: <span style={{ color: 'var(--danger-color)' }}>{result.data.failedTestCase.actualOutput || '(empty)'}</span></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

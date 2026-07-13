import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layouts
import { AuthLayout }    from './components/layouts/AuthLayout';
import { MainLayout }    from './components/layouts/MainLayout';
import { ProtectedRoute } from './components/layouts/ProtectedRoute';

// Auth
import { AuthPage }         from './features/auth/AuthPage';
import { OnboardingWizard } from './features/auth/OnboardingWizard';

// Pages
import { Dashboard }        from './pages/Dashboard';
import { RoadmapPage }      from './pages/RoadmapPage';
import { TopicDetailsPage } from './pages/TopicDetailsPage';
import { QuestsPage }       from './pages/QuestsPage';
import { BookmarksPage }    from './pages/BookmarksPage';
import { SettingsPage }     from './pages/SettingsPage';

// Features
import { ProblemSolverPage } from './features/learning/ProblemSolverPage';

function App() {
  return (
    <Router>
      <div style={{ height: '100%' }}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid rgba(255,255,255,0.1)' },
          success: { iconTheme: { primary: '#10b981', secondary: '#f1f5f9' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' } },
        }}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/auth" />} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/auth" element={<AuthPage />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/onboarding" element={<OnboardingWizard />} />

          <Route element={<MainLayout />}>
            <Route path="/dashboard"        element={<Dashboard />} />
            <Route path="/roadmap"          element={<RoadmapPage />} />
            <Route path="/topic/:id"        element={<TopicDetailsPage />} />
            <Route path="/problem/:id"      element={<ProblemSolverPage />} />
            <Route path="/quests"           element={<QuestsPage />} />
            <Route path="/bookmarks"        element={<BookmarksPage />} />
            <Route path="/settings"         element={<SettingsPage />} />
          </Route>
        </Route>
      </Routes>
      </div>
    </Router>
  );
}

export default App;

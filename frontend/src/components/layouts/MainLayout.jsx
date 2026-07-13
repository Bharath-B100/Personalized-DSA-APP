import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

export const MainLayout = () => {
  return (
    <div style={{ display: 'flex', height: '100%', backgroundColor: 'var(--bg-color)', overflow: 'hidden' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
        <TopHeader />
        <main className="animate-fade-in" style={{ flex: 1, padding: '0 1rem 1rem 0', overflowY: 'auto', minHeight: 0 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

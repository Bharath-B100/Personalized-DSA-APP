import React from 'react';
import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className="flex-center" style={{ height: '100%', width: '100%', background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)' }}>
      <div style={{ width: '100%', maxWidth: '400px', padding: '1rem' }}>
        <Outlet />
      </div>
    </div>
  );
};

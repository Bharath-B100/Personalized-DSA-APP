import React from 'react';
import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className="flex-center" style={{ minHeight: '100vh', width: '100%', padding: '1.5rem' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <Outlet />
      </div>
    </div>
  );
};

import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { initializeUsers } from '../utils/storage';

export function Root() {
  useEffect(() => {
    initializeUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      <Outlet />
    </div>
  );
}

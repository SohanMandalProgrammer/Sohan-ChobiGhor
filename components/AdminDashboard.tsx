
import React from 'react';
import { Button, Card } from './ui';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans flex items-center justify-center">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="py-6 mb-8 text-center">
          <h1 className="text-5xl font-bold text-white tracking-wider">
            Sohan <span className="text-brand-gold">ChobiGhor</span>
          </h1>
          <p className="text-gray-400 mt-2">Admin Panel</p>
        </header>
        <Card>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white">Welcome back, Admin Sohan.</h2>
            <p className="text-gray-400">You have full system access. 💼</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <Card className="hover:border-brand-gold transition-colors cursor-pointer">
                <h3 className="text-lg font-semibold text-white">User Management</h3>
            </Card>
             <Card className="hover:border-brand-gold transition-colors cursor-pointer">
                <h3 className="text-lg font-semibold text-white">Billing & Plans</h3>
            </Card>
             <Card className="hover:border-brand-gold transition-colors cursor-pointer">
                <h3 className="text-lg font-semibold text-white">Content Moderation</h3>
            </Card>
          </div>
           <div className="mt-8 text-center">
                <Button onClick={onLogout} variant="secondary">Logout</Button>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

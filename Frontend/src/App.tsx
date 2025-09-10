import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import OfficerDashboard from './components/OfficerDashboard';

type ViewType = 
  | 'landing'
  | 'user'
  | 'admin'
  | 'officer';


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('landing');

  const renderNavigation = () => (
    <nav className="w-full bg-white border-b shadow">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <span className="text-xl font-bold text-gray-900">भारतीय पुलिस सेवा</span>
            <span className="text-sm text-gray-600">Indian Police Service</span>
          </div>
          <div className="flex space-x-4">
            <button onClick={() => setCurrentView('landing')} className="px-3 py-2 rounded text-gray-800 hover:bg-gray-100">Home</button>
            <button onClick={() => setCurrentView('user')} className="px-3 py-2 rounded text-gray-800 hover:bg-gray-100">User Dashboard</button>
            <button onClick={() => setCurrentView('admin')} className="px-3 py-2 rounded text-gray-800 hover:bg-gray-100">Admin Dashboard</button>
            <button onClick={() => setCurrentView('officer')} className="px-3 py-2 rounded text-gray-800 hover:bg-gray-100">Officer Dashboard</button>
          </div>
        </div>
      </div>
    </nav>
  );

  const renderMainContent = () => {
    switch (currentView) {
      case 'user':
        return <UserDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'officer':
        return <OfficerDashboard />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderNavigation()}
      <div className="pt-8">
        {renderMainContent()}
      </div>
    </div>
  );
};

export default App;
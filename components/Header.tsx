
import React from 'react';
import { User } from '../types';

interface HeaderProps {
    user: User;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <div className="relative">
        <header className="py-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wider">
                Sohan <span className="text-brand-gold">ChobiGhor</span>
            </h1>
            <p className="text-gray-400 mt-2 text-sm md:text-base">Your Personal AI Visual Studio</p>
        </header>
        <div className="absolute top-1/2 -translate-y-1/2 right-0 flex items-center space-x-3">
            <div className="text-right hidden md:block">
                <p className="font-semibold text-white text-sm">{user.name}</p>
            </div>
            <img src={user.avatar_url} alt="User Avatar" className="w-12 h-12 rounded-full border-2 border-brand-gold"/>
            <button 
                onClick={onLogout} 
                className="bg-dark-surface text-gray-300 hover:bg-gray-800 rounded-full p-2 transition-colors"
                aria-label="Logout"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
            </button>
        </div>
    </div>
  );
};

export default Header;

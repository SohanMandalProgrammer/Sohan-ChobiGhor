
import React, { useState, useEffect } from 'react';
import { AppMode, HistoryItem, User } from './types';
import Header from './components/Header';
import TabSelector from './components/TabSelector';
import ImageGenerator from './components/ImageGenerator';
import ImageEditor from './components/ImageEditor';
import VideoGenerator from './components/VideoGenerator';
import CreativeAssistant from './components/CreativeAssistant';
import History from './components/History';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';

const HISTORY_STORAGE_KEY = 'sohan-chobighor-history';
const USER_STORAGE_KEY = 'sohan-chobighor-user';
const ADMIN_STORAGE_KEY = 'sohan-chobighor-admin';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mode, setMode] = useState<AppMode>(AppMode.GENERATE);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
        const storedAdmin = localStorage.getItem(ADMIN_STORAGE_KEY);
        if (storedAdmin === 'true') {
            setIsAdmin(true);
            return;
        }

        const storedUser = localStorage.getItem(USER_STORAGE_KEY);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (error) {
        console.error("Failed to parse from localStorage", error);
        localStorage.clear();
    }
  }, []);

  useEffect(() => {
    if (user) {
        try {
            const storedHistory = localStorage.getItem(`${HISTORY_STORAGE_KEY}_${user.uid}`);
            setHistory(storedHistory ? JSON.parse(storedHistory) : []);
        } catch (error) {
            console.error("Failed to parse history from localStorage", error);
            setHistory([]);
        }
    } else {
        setHistory([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
        localStorage.setItem(`${HISTORY_STORAGE_KEY}_${user.uid}`, JSON.stringify(history));
    }
  }, [history, user]);

  const handleLogin = (details: { name: string; email: string }) => {
    const newUser: User = {
      uid: `uid_${details.email}`, // Use email for a pseudo-stable UID
      name: details.name,
      email: details.email,
      avatar_url: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(details.name)}`,
    };
    setUser(newUser);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  };

  const addToHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: HistoryItem = {
        ...item,
        id: Date.now(),
        timestamp: Date.now(),
    };
    setHistory(prev => [newItem, ...prev]);
  };

  const removeFromHistory = (id: number) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };
  
  if (isAdmin) {
    return <AdminDashboard onLogout={handleAdminLogout} />;
  }

  if (!user) {
    return <Login onLogin={handleLogin} onAdminLogin={handleAdminLogin} />;
  }

  const renderContent = () => {
    switch (mode) {
      case AppMode.GENERATE:
        return <ImageGenerator onImageGenerated={addToHistory} />;
      case AppMode.EDIT:
        return <ImageEditor onImageEdited={addToHistory} />;
      case AppMode.VIDEO:
        return <VideoGenerator />;
      case AppMode.ASSISTANT:
        return <CreativeAssistant />;
      case AppMode.HISTORY:
        return <History history={history} user={user} onRemoveItem={removeFromHistory} onClearHistory={clearHistory} />;
      default:
        return <ImageGenerator onImageGenerated={addToHistory} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header user={user} onLogout={handleLogout} />
        <TabSelector activeMode={mode} onModeChange={setMode} />
        <main>
          {renderContent()}
        </main>
         <footer className="text-center text-gray-600 mt-12 text-sm">
            <p>&copy; {new Date().getFullYear()} Sohan ChobiGhor. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;

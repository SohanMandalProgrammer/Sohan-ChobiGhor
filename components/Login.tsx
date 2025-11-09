
import React, { useState } from 'react';
import { Button, Card, Input } from './ui';

interface LoginProps {
  onLogin: (details: { name: string; email: string }) => void;
  onAdminLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onAdminLogin }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Admin check
    if (mode === 'signin' && email === 'admin@gmail.com') {
      if (password === 'admin') {
        onAdminLogin();
        return;
      } else {
        setError('Invalid admin credentials. Please try again.');
        return;
      }
    }

    // Regular user validation
    if (!email || !password || (mode === 'signup' && !name)) {
        setError('Please fill in all fields.');
        return;
    }
    
    // Regular user login/signup
    onLogin({ name: mode === 'signup' ? name : email.split('@')[0], email });
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans flex items-center justify-center">
      <div className="container mx-auto px-4 py-8 max-w-md">
        <header className="py-6 mb-8 text-center">
          <h1 className="text-5xl font-bold text-white tracking-wider">
            Sohan <span className="text-brand-gold">ChobiGhor</span>
          </h1>
          <p className="text-gray-400 mt-2">Your Personal AI Visual Studio</p>
        </header>
        <Card className="text-left">
          <div className="flex border-b border-dark-border mb-6">
              <button onClick={() => { setMode('signin'); setError(''); }} className={`w-1/2 py-3 text-sm font-semibold transition-colors ${mode === 'signin' ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-gray-500 hover:text-white'}`}>Sign In</button>
              <button onClick={() => { setMode('signup'); setError(''); }} className={`w-1/2 py-3 text-sm font-semibold transition-colors ${mode === 'signup' ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-gray-500 hover:text-white'}`}>Sign Up</button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
                <div>
                    <label className="text-sm font-medium text-gray-400 mb-1 block">Name</label>
                    <Input type="text" placeholder="Sohan" value={name} onChange={e => setName(e.target.value)} required/>
                </div>
            )}
            <div>
                <label className="text-sm font-medium text-gray-400 mb-1 block">Email Address</label>
                <Input type="email" placeholder="sohan@example.com" value={email} onChange={e => setEmail(e.target.value)} required/>
            </div>
             <div>
                <label className="text-sm font-medium text-gray-400 mb-1 block">Password</label>
                <Input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required/>
            </div>
            {error && <p className="text-sm text-red-500 text-center pt-1">{error}</p>}
            <div className="pt-2">
                <Button type="submit" className="w-full">
                    {mode === 'signin' ? 'Sign In' : 'Create Account'}
                </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConfig } from '../../context/ConfigContext';
import { User, Key, ArrowRight, ShieldCheck } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useConfig();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/admin/dashboard');
    } else {
      setError('AUTHENTICATION FAILED: ACCESS DENIED');
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amazon-orange/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="relative group">
          {/* Glowing Outer Border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-amazon-orange/50 to-orange-600/30 rounded-2xl opacity-20 group-hover:opacity-100 blur transition duration-1000 animate-pulse"></div>
          
          <div className="relative bg-[#0A0A0C] border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl backdrop-blur-xl">
            {/* Security Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-amazon-orange/5 rounded-full flex items-center justify-center border border-amazon-orange/20 shadow-[0_0_30px_rgba(255,153,0,0.15)] group-hover:scale-110 transition-transform duration-500">
                 <ShieldCheck className="w-10 h-10 text-amazon-orange" />
              </div>
            </div>
            
            <h2 className="text-3xl font-display font-bold text-center text-white mb-2 tracking-tight">Admin Portal</h2>
            <p className="text-gray-500 text-center text-xs mb-8 font-mono tracking-widest uppercase">Encryption Mode: Active</p>

            {/* Credential Hint Box - Text 'test / root' removed as requested */}
            <div className="mb-8 p-4 bg-amazon-orange/10 border border-amazon-orange/20 rounded-xl text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer"></div>
              <p className="text-amazon-orange text-xs font-mono tracking-widest uppercase">Authorization Required</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <div className="relative">
                  <User className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange transition-all placeholder:text-gray-700 font-sans"
                    placeholder="Username"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative">
                  <Key className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange transition-all placeholder:text-gray-700 font-sans"
                    placeholder="Password"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="text-red-500 text-xs font-mono text-center bg-red-500/10 border border-red-500/20 rounded-lg p-3 animate-pulse">
                  {error}
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-amazon-orange to-orange-600 text-white font-bold py-4 rounded-xl hover:shadow-[0_0_30px_rgba(255,153,0,0.4)] transition-all flex items-center justify-center gap-2 group/btn active:scale-95"
              >
                Launch Dashboard
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
        <p className="text-center text-gray-700 text-[10px] mt-8 font-mono tracking-widest uppercase">Secure Admin v2.5 // No Unauthorized Access</p>
      </div>
    </div>
  );
};
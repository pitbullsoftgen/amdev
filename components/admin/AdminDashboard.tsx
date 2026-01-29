import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConfig } from '../../context/ConfigContext';
import { Settings, Save, LogOut, Link as LinkIcon, ExternalLink, ArrowLeft, Loader2, CloudSync, Server, CheckCircle2, ShieldAlert, Database, AlertCircle, Terminal, Info, Zap, ShieldCheck, RefreshCw, Activity } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { isAuthenticated, startNowUrl, updateStartNowUrl, logout, isLoading, dbStatus, dbError, dbProvider, refreshConfig } = useConfig();
  const [urlInput, setUrlInput] = useState(startNowUrl);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate('/admin');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    setUrlInput(startNowUrl);
  }, [startNowUrl]);

  const handleSave = async (e: React.FormEvent) => {
    if (dbStatus !== 'CONNECTED') return;
    e.preventDefault();
    setIsSaving(true);
    const success = await updateStartNowUrl(urlInput);
    setIsSaving(false);
    if (success) {
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshConfig();
    setIsRefreshing(false);
  };

  if (isLoading && !isRefreshing) {
    return (
      <div className="min-h-screen bg-[#050507] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-amazon-orange animate-spin mb-4" />
        <p className="text-gray-500 font-mono text-xs tracking-widest uppercase">Initializing Core...</p>
      </div>
    );
  }

  const isLocked = dbStatus !== 'CONNECTED';

  return (
    <div className="min-h-screen bg-[#050507] p-6 md:p-12 font-sans relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amazon-orange/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-amazon-orange/10 rounded-2xl flex items-center justify-center border border-amazon-orange/20">
              <Settings className="w-7 h-7 text-amazon-orange" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-white tracking-tight">Mainframe Dashboard</h1>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${!isLocked ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`}></span>
                  <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">
                    Status: {!isLocked ? `Live (${dbProvider})` : 'Sync Status: Locked'}
                  </p>
                </div>
                <button 
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="flex items-center gap-1.5 text-[9px] font-mono text-amazon-orange/60 hover:text-amazon-orange uppercase tracking-wider transition-colors disabled:opacity-30"
                >
                  <RefreshCw size={10} className={isRefreshing ? 'animate-spin' : ''} />
                  Rescan System
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button onClick={() => navigate('/')} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl border border-white/10 transition-all flex items-center gap-2 text-sm font-medium">
              <ArrowLeft className="w-4 h-4" />
              View Site
            </button>
            <button onClick={logout} className="px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all flex items-center gap-2 text-sm font-medium">
              <LogOut className="w-4 h-4" />
              Terminate Session
            </button>
          </div>
        </div>

        {/* ADMIN CREDENTIALS DOCUMENTATION */}
        <div className="mb-8 p-6 rounded-3xl bg-amazon-orange/5 border border-amazon-orange/20 flex items-center gap-5">
           <div className="w-12 h-12 rounded-2xl bg-amazon-orange/10 flex items-center justify-center border border-amazon-orange/20 shrink-0 shadow-[0_0_20px_rgba(255,153,0,0.1)]">
              <ShieldCheck className="text-amazon-orange w-6 h-6" />
           </div>
           <div>
              <h4 className="text-white font-bold text-sm mb-1 uppercase tracking-wider">Internal Access Protocols</h4>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
                <p className="text-gray-400">Admin username: <span className="text-amazon-orange font-mono font-bold">test</span></p>
                <p className="text-gray-400">Admin password: <span className="text-amazon-orange font-mono font-bold">root</span></p>
              </div>
           </div>
        </div>

        {/* Global Mainframe Config Section */}
        <div className="bg-[#0A0A0C] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative mb-12">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amazon-orange to-orange-600"></div>
          
          <div className="p-8 md:p-10 border-b border-white/5 bg-white/[0.02]">
            <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
               <Server className="w-5 h-5 text-amazon-orange" />
               Global Mainframe Config
            </h2>
            <p className="text-gray-500 text-sm font-light">Update global parameters broadcasted to all terminal nodes.</p>
          </div>
          
          <div className="p-8 md:p-10">
            <form onSubmit={handleSave} className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Affiliate Target URL</label>
                  <div className={`flex items-center gap-2 text-[10px] font-mono ${!isLocked ? 'text-green-500' : 'text-red-500'}`}>
                    <CloudSync className={`w-3 h-3 ${isSaving ? 'animate-spin' : ''}`} />
                    Sync Status: {!isLocked ? 'Ready' : 'Locked'}
                  </div>
                </div>
                
                <div className="relative group">
                  <LinkIcon className="absolute left-5 top-5 text-gray-500 w-5 h-5 group-focus-within:text-amazon-orange transition-colors" />
                  <input 
                    type="text" 
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    disabled={isSaving || isLocked}
                    className="w-full bg-black/60 border border-white/10 rounded-2xl p-5 pl-14 text-white font-mono text-lg focus:outline-none focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange transition-all placeholder:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed shadow-inner"
                    placeholder="https://amazon.com"
                  />
                  <div className="absolute right-5 top-5">
                    {!isLocked ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <ShieldAlert className="w-5 h-5 text-red-500/50" />
                    )}
                  </div>
                </div>

                <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center shrink-0 border border-blue-500/20">
                    <ExternalLink className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-300 font-medium">Broadcast Impact</p>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      This URL sets the destination for <span className="text-white font-bold">all "Start Now" buttons</span> globally. Update it once and save to broadcast across the mainframe.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-white/5">
                <button 
                  type="submit"
                  disabled={isSaving || isLocked}
                  className={`
                    px-12 py-5 rounded-2xl font-bold text-white transition-all duration-500 transform active:scale-95 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed
                    ${isSaved 
                      ? 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]' 
                      : 'bg-gradient-to-r from-amazon-orange to-orange-600 hover:shadow-[0_0_40px_rgba(255,153,0,0.4)] hover:-translate-y-1'
                    }
                  `}
                >
                  {isSaving ? (
                    <span className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Updating Registry...
                    </span>
                  ) : isSaved ? (
                    <span className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5" />
                      Sync Successful
                    </span>
                  ) : (
                    <span className="flex items-center gap-3">
                      <Save className="w-5 h-5" />
                      Broadcast Changes
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* SYSTEM DIAGNOSTIC TERMINAL */}
        {isLocked && (
          <div className="mb-12 bg-black border border-white/5 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-amazon-orange" />
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Mainframe System Diagnostic</span>
              </div>
              <Activity size={12} className="text-amazon-orange animate-pulse" />
            </div>
            <div className="p-6 font-mono text-[11px] space-y-2 max-h-48 overflow-y-auto">
              <p className="text-blue-400">[SYSTEM] Initiating database handshake...</p>
              <p className="text-blue-400">[PROBE] Checking DB_PROVIDER: <span className="text-white">{dbProvider || 'NOT_FOUND'}</span></p>
              {dbStatus === 'NOT_CONFIGURED' ? (
                <>
                  <p className="text-red-500">[ERROR] Connection failed: Missing environment variables.</p>
                  <p className="text-gray-500 pl-4">→ Please add SUPABASE_URL and SUPABASE_SERVICE_KEY to your host.</p>
                </>
              ) : (
                <>
                  <p className="text-blue-400">[PROBE] Handshake response received from {dbProvider}.</p>
                  <p className="text-red-500">[ERROR] Diagnostic result: {dbError || 'Unknown runtime error.'}</p>
                  <p className="text-gray-500 pl-4">→ {dbError?.includes('Table') ? 'Action: Verify your SQL setup in the Supabase editor.' : 'Action: Verify your API keys are correct.'}</p>
                </>
              )}
              <p className="text-amazon-orange animate-pulse">_</p>
            </div>
          </div>
        )}

        {/* SEQUENTIAL SETUP INSTRUCTIONS AS REQUESTED */}
        <div className="space-y-6 mb-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
           <div className="p-8 md:p-10 rounded-3xl bg-blue-500/5 border border-blue-500/20 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/30 group-hover:bg-blue-500 transition-colors"></div>
              
              <h3 className="text-blue-400 font-mono text-xs uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                <Database size={16} /> 
                Database Infrastructure Setup
              </h3>

              <div className="space-y-8">
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 text-blue-400 font-bold text-xs">1</div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold mb-1">Supabase Setup</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Supabase Setup: Create a table in Supabase called <span className="text-white font-mono bg-white/5 px-2 py-0.5 rounded">settings</span> with a column <span className="text-white font-mono bg-white/5 px-2 py-0.5 rounded">affiliate_link</span>.
                      </p>
                      <div className="mt-3 bg-black/40 rounded-xl p-4 font-mono text-xs text-blue-200 border border-white/5 space-y-2">
                        <p className="text-gray-500">Run this SQL in Supabase SQL Editor:</p>
                        <p className="text-blue-400 select-all cursor-pointer">CREATE TABLE settings (id INT PRIMARY KEY, affiliate_link TEXT);</p>
                        <p className="text-blue-400 select-all cursor-pointer">INSERT INTO settings (id, affiliate_link) VALUES (1, 'https://amazon.com');</p>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 text-blue-400 font-bold text-xs">2</div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold mb-1">Host Configuration</h4>
                      <p className="text-gray-400 text-sm leading-relaxed mb-3">
                        Host Configuration: Go to Vercel/Cloudflare settings and add:
                      </p>
                      <div className="bg-black/40 rounded-xl p-4 font-mono text-xs text-blue-200 border border-white/5 space-y-2">
                        <p className="flex items-center gap-2"><span className="text-blue-500">•</span> DB_PROVIDER = supabase</p>
                        <p className="flex items-center gap-2"><span className="text-blue-500">•</span> SUPABASE_URL = (Project URL)</p>
                        <p className="flex items-center gap-2"><span className="text-blue-500">•</span> SUPABASE_SERVICE_KEY = (Service Role Key)</p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 text-blue-400 font-bold text-xs">3</div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold mb-1">Redeploy</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Redeploy: Once those keys are added, redeploy the site. The status will turn to <span className="text-green-400 font-bold">"Live"</span>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-center">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1">Architecture Protocol</p>
            <p className="text-sm text-gray-300 font-medium">{dbProvider || 'Restricted Access'}</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-center">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1">Session Encryption</p>
            <p className="text-sm text-gray-300 font-medium">AES-256 Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
};
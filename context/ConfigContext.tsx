import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface ConfigContextType {
  startNowUrl: string;
  updateStartNowUrl: (url: string) => Promise<boolean>;
  isAuthenticated: boolean;
  isLoading: boolean;
  dbStatus: 'CONNECTED' | 'NOT_CONFIGURED' | 'ERROR' | 'OFFLINE';
  dbError: string | null;
  dbProvider: string | null;
  login: (u: string, p: string) => boolean;
  logout: () => void;
  refreshConfig: () => Promise<void>;
}

const ConfigContext = createContext<ConfigContextType>({} as ConfigContextType);

export const useConfig = () => useContext(ConfigContext);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [startNowUrl, setStartNowUrl] = useState('https://amazon.com');
  const [isLoading, setIsLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState<'CONNECTED' | 'NOT_CONFIGURED' | 'ERROR' | 'OFFLINE'>('CONNECTED');
  const [dbError, setDbError] = useState<string | null>(null);
  const [dbProvider, setDbProvider] = useState<string | null>(null);
  
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAdminAuth') === 'true';
  });

  const fetchConfig = useCallback(async () => {
    setIsLoading(true);
    setDbError(null);
    try {
      const response = await fetch('/api/settings');
      
      // Handle 404 (Missing API) gracefully for static hosting environments
      if (response.status === 404) {
        console.warn('API Endpoint not found (404). Falling back to default settings.');
        setDbStatus('OFFLINE');
        setDbError('Backend API not found on this host.');
        setIsLoading(false);
        return;
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.warn('Received non-JSON response:', text.substring(0, 50));
        setDbStatus('OFFLINE');
        setDbError('Server returned non-JSON response.');
        setIsLoading(false);
        return;
      }

      let data;
      try {
        data = await response.json();
      } catch (parseError) {
        console.error('JSON parsing failed:', parseError);
        setDbStatus('ERROR');
        setDbError('Malformed response body.');
        setIsLoading(false);
        return;
      }

      if (response.status === 503 || data.code === 'DATABASE_NOT_CONFIGURED') {
        setDbStatus('NOT_CONFIGURED');
        setDbError('Environment variables missing.');
        setIsLoading(false);
        return;
      }

      if (response.ok) {
        setStartNowUrl(data.affiliate_link || 'https://amazon.com');
        setDbProvider(data.provider || 'External DB');
        setDbStatus('CONNECTED');
      } else {
        setDbStatus('ERROR');
        setDbError(data.error || 'Connection failed.');
      }
    } catch (error: any) {
      console.error('Config fetch failed:', error);
      setDbStatus('ERROR');
      setDbError(error.message || 'Network or server error.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  const updateStartNowUrl = async (url: string) => {
    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ affiliate_link: url }),
      });

      if (response.ok) {
        setStartNowUrl(url);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Update failed:', error);
      return false; 
    }
  };

  const login = (u: string, p: string) => {
    if (u === 'test' && p === 'root') {
      setIsAuthenticated(true);
      localStorage.setItem('isAdminAuth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAdminAuth');
  };

  return (
    <ConfigContext.Provider value={{ 
      startNowUrl, 
      updateStartNowUrl, 
      isAuthenticated, 
      isLoading,
      dbStatus,
      dbError,
      dbProvider,
      login, 
      logout,
      refreshConfig: fetchConfig
    }}>
      {children}
    </ConfigContext.Provider>
  );
};
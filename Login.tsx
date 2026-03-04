import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';

export const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Auto-register then login for demo simplicity
      await api.register(username, password).catch(() => {});
      const { token, user } = await api.login(username, password);
      login(token, user);
      navigate('/');
    } catch (err) {
      alert(t('auth.error_invalid'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-purple-900 to-slate-900">
      <form onSubmit={handleSubmit} className="glass-card p-8 w-full max-w-md animate-fade">
        <h1 className="text-3xl font-bold text-center mb-8">{t('common.welcome')}</h1>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-text-muted mb-2">{t('auth.username')}</label>
            <input 
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-text-muted mb-2">{t('auth.password')}</label>
            <input 
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            className="btn-primary w-full py-3 mt-4"
            disabled={loading}
          >
            {loading ? '...' : t('auth.login_button')}
          </button>
        </div>
      </form>
    </div>
  );
};

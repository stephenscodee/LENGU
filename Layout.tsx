import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { LogOut, Plus } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onAddNote?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onAddNote }) => {
  const { t, i18n } = useTranslation();
  const { logout } = useAuth();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="glass-card m-4 p-4 flex justify-between items-center sticky top-4 z-50">
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          LENGU
        </h1>
        
        <div className="flex items-center gap-4">
          <select 
            onChange={(e) => changeLanguage(e.target.value)} 
            value={i18n.language}
            className="input-field py-1 px-2 text-sm w-auto"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
            <option value="ar">AR</option>
            <option value="zh">ZH</option>
          </select>

          {onAddNote && (
            <button onClick={onAddNote} className="btn-primary flex items-center gap-2">
              <Plus size={18} /> {t('common.add_note')}
            </button>
          )}

          <button onClick={logout} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <LogOut size={20} className="text-red-400" />
          </button>
        </div>
      </nav>

      <main className="flex-1 p-4 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
};

import React from 'react';
import { Translation, User, View, Language } from '../types';
import { GlobeIcon } from './Icons';
import { ProfileDropdown } from './ProfileDropdown';

interface HeaderProps {
  t: Translation;
  onToggleTheme: () => void;
  isDarkMode: boolean;
  isScrolled: boolean;
  currentUser: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onNavigate: (view: View) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ t, onToggleTheme, isDarkMode, isScrolled, currentUser, onLoginClick, onLogout, onNavigate, language, onLanguageChange }) => {
  return (
    <header className={`sticky top-0 z-20 transition-all duration-300 ${isScrolled ? 'shadow-lg bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-lg' : 'shadow-md bg-light-card dark:bg-dark-card'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
          <button onClick={() => onNavigate('dashboard')} className="flex-shrink-0" aria-label="Go to dashboard">
            <div className="flex items-center space-x-3">
              <div className="bg-primary p-2 rounded-lg">
                <GlobeIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-extrabold text-primary">{t.appName}</h1>
            </div>
          </button>
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full text-gray-600 dark:text-dark-subtle hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label={isDarkMode ? t.lightMode : t.darkMode}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <select 
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"
            >
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="rw">RW</option>
            </select>
            {currentUser ? (
               <ProfileDropdown 
                  user={currentUser} 
                  onNavigate={onNavigate}
                  onLogout={onLogout}
                  t={t}
                />
            ) : (
               <button onClick={onLoginClick} className="bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent-hover transition-colors duration-200 transform hover:scale-105">
                {t.login}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

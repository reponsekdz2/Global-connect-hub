import React from 'react';
import { Translation, View, Language } from '../types';
import { UserCircleIcon, ArrowRightOnRectangleIcon } from './Icons';

interface SettingsProps {
  t: Translation;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onLogout: () => void;
  setCurrentView: (view: View) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const SettingsCard: React.FC<{title: string, children: React.ReactNode, className?: string}> = ({title, children, className}) => (
    <div className={`bg-light dark:bg-dark p-6 rounded-xl shadow-md ${className}`}>
        <h3 className="text-xl font-bold text-dark dark:text-dark-text mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">{title}</h3>
        <div className="space-y-4">{children}</div>
    </div>
);

const SettingsRow: React.FC<{label: string, children: React.ReactNode}> = ({label, children}) => (
     <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-700 dark:text-dark-subtle">{label}</span>
        {children}
    </div>
)

export const Settings: React.FC<SettingsProps> = ({ t, isDarkMode, onToggleTheme, onLogout, setCurrentView, language, onLanguageChange }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="text-center">
            <h2 className="text-3xl font-bold text-dark dark:text-dark-text">{t.settings}</h2>
            <p className="text-gray-500 dark:text-dark-subtle mt-2">{t.settingsDescription}</p>
        </div>

        <div className="space-y-8">
            <SettingsCard title={t.profileSettings}>
                 <button 
                    onClick={() => setCurrentView('my-profile')}
                    className="w-full flex items-center justify-between p-3 rounded-lg text-left font-semibold transition-colors duration-200 text-primary hover:bg-primary/10"
                >
                    <div className="flex items-center space-x-3">
                        <UserCircleIcon className="w-6 h-6" />
                        <span>{t.viewMyProfile}</span>
                    </div>
                     <span className="text-sm font-normal">&#x27A4;</span>
                </button>
                 <button 
                    onClick={() => setCurrentView('edit-profile')}
                    className="w-full flex items-center justify-between p-3 rounded-lg text-left font-semibold transition-colors duration-200 text-primary hover:bg-primary/10"
                >
                    <div className="flex items-center space-x-3">
                        <UserCircleIcon className="w-6 h-6" />
                        <span>{t.editYourProfile}</span>
                    </div>
                     <span className="text-sm font-normal">&#x27A4;</span>
                </button>
            </SettingsCard>
            
            <SettingsCard title={t.appearanceSettings}>
                <SettingsRow label={isDarkMode ? t.lightMode : t.darkMode}>
                    <button
                        onClick={onToggleTheme}
                        className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-gray-200 dark:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                        >
                        <span
                            className={`${
                            isDarkMode ? 'translate-x-6' : 'translate-x-1'
                            } inline-block w-4 h-4 transform bg-white rounded-full transition-transform`}
                        />
                    </button>
                </SettingsRow>
                 <SettingsRow label={t.language}>
                     <select 
                        value={language}
                        onChange={(e) => onLanguageChange(e.target.value as Language)}
                        className="rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"
                     >
                        <option value="en">English</option>
                        <option value="fr">Français</option>
                        <option value="rw">Kinyarwanda</option>
                    </select>
                </SettingsRow>
            </SettingsCard>

            <SettingsCard title={t.accountSettings}>
                 <button
                    onClick={onLogout}
                    className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left font-semibold transition-colors duration-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                    <ArrowRightOnRectangleIcon className="w-6 h-6" />
                    <span>{t.logout}</span>
                </button>
            </SettingsCard>

        </div>
    </div>
  );
};
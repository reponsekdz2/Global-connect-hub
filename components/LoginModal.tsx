import React, { useState } from 'react';
import { Translation } from '../types';

interface LoginModalProps {
  t: Translation;
  onClose: () => void;
  onLogin: (email: string, password?: string, isAdminAttempt?: boolean) => void;
  onNavigateToSignUp: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ t, onClose, onLogin, onNavigateToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e: React.FormEvent, isAdmin: boolean = false) => {
    e.preventDefault();
    onLogin(email, password, isAdmin);
  };
    
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-2xl w-full max-w-md animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <h2 className="text-3xl font-bold text-center mb-4 text-dark dark:text-dark-text">{t.login}</h2>
        <form onSubmit={(e) => handleLoginSubmit(e)} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.email}</label>
                <input 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required 
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" 
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.password}</label>
                <input 
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required 
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" 
                />
            </div>
          <div className="mt-6">
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-hover transition-colors duration-200"
            >
              {t.login}
            </button>
          </div>
        </form>
         <p className="text-center text-sm text-gray-500 dark:text-dark-subtle mt-6">
            {t.dontHaveAccount}{' '}
            <button onClick={onNavigateToSignUp} className="font-semibold text-primary hover:underline">
                {t.signUp}
            </button>
        </p>
         <div className="text-center mt-4">
            <button onClick={(e) => handleLoginSubmit(e, true)} className="text-xs text-gray-400 hover:text-primary hover:underline">
                {t.loginAsAdmin}
            </button>
        </div>
      </div>
    </div>
  );
};
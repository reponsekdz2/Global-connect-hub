import React, { useState, useEffect, useRef } from 'react';
import { User, View, Translation } from '../types';
import { UserCircleIcon, SettingsIcon, ArrowRightOnRectangleIcon } from './Icons';

interface ProfileDropdownProps {
  user: User;
  onNavigate: (view: View) => void;
  onLogout: () => void;
  t: Translation;
}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ user, onNavigate, onLogout, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleNavigation = (view: View) => {
    onNavigate(view);
    setIsOpen(false);
  };
  
  const handleLogout = () => {
    onLogout();
    setIsOpen(false);
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
        <img src={user.imageUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-primary hover:ring-secondary transition-all" />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-light-card dark:bg-dark-card rounded-xl shadow-lg ring-1 ring-black ring-opacity-5 z-30 animate-fade-in-down">
          <div className="p-2">
             <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-dark dark:text-dark-text truncate">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-dark-subtle truncate">{user.email}</p>
            </div>
            <div className="py-1">
                 <button
                    onClick={() => handleNavigation('my-profile')}
                    className="w-full text-left flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 text-gray-700 dark:text-dark-subtle hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                    <UserCircleIcon className="w-5 h-5" />
                    <span>{t.viewMyProfile}</span>
                </button>
                <button
                    onClick={() => handleNavigation('settings')}
                    className="w-full text-left flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 text-gray-700 dark:text-dark-subtle hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                    <SettingsIcon className="w-5 h-5" />
                    <span>{t.settings}</span>
                </button>
            </div>
             <div className="py-1 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                    <ArrowRightOnRectangleIcon className="w-5 h-5" />
                    <span>{t.logout}</span>
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

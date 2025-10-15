import React, { useState, useEffect } from 'react';
import { View, Translation, User } from '../types';
import { DashboardIcon, ChatIcon, SettingsIcon, UserGroupIcon, BriefcaseIcon, ArrowRightOnRectangleIcon, UserCircleIcon, ChevronDownIcon, UsersIcon, SparklesIcon, VideoCameraIcon } from './Icons';

// Custom hook for number animation
const useCountUp = (end: number, duration: number = 1000) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const startTime = Date.now();
        
        const counter = () => {
            const timePassed = Date.now() - startTime;
            const progress = timePassed / duration;
            const currentCount = Math.min(Math.floor(end * progress), end);
            
            setCount(currentCount);

            if (timePassed < duration) {
                requestAnimationFrame(counter);
            } else {
                setCount(end);
            }
        };
        
        requestAnimationFrame(counter);

    }, [end, duration]);

    return count;
};


interface SidebarNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  t: Translation;
  currentUser: User | null;
  onLogout: () => void;
  stats: {
    activeProjects: number;
    unreadMessages: number;
    followers: number;
  }
}

const UserProfile = ({ user, t }: { user: User, t: Translation }) => {
  const [status, setStatus] = useState('online');
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const statuses = {
    online: { label: t.online, color: 'bg-green-500' },
    away: { label: t.away, color: 'bg-yellow-500' },
    busy: { label: t.busy, color: 'bg-red-500' },
  };

  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center space-x-4">
        <img src={user.imageUrl} alt={user.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-accent" />
        <div>
          <h3 className="font-bold text-lg text-dark dark:text-dark-text">{user.name}</h3>
          <div className="relative">
            <button onClick={() => setIsStatusOpen(!isStatusOpen)} className="flex items-center space-x-1 text-sm text-gray-500 dark:text-dark-subtle">
              <span className={`w-2 h-2 rounded-full ${statuses[status].color}`}></span>
              <span>{statuses[status].label}</span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>
            {isStatusOpen && (
              <div className="absolute top-full left-0 mt-2 bg-light-card dark:bg-dark-card rounded-md shadow-lg z-10 w-32">
                {Object.entries(statuses).map(([key, value]) => (
                  <button key={key} onClick={() => { setStatus(key); setIsStatusOpen(false); }} className="w-full text-left px-3 py-2 text-sm flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                     <span className={`w-2 h-2 rounded-full ${value.color}`}></span>
                     <span>{value.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon }: { label: string, value: number, icon: React.FC<{className?: string}> }) => {
    const animatedValue = useCountUp(value);
    return (
        <div className="bg-light dark:bg-dark rounded-lg p-3 flex items-center space-x-3">
            <div className="bg-primary/10 p-2 rounded-md">
                <Icon className="w-5 h-5 text-primary" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-dark-subtle">{label}</p>
                <p className="text-lg font-bold text-dark dark:text-dark-text">{animatedValue}</p>
            </div>
        </div>
    );
};

export const SidebarNav: React.FC<SidebarNavProps> = ({ currentView, setCurrentView, t, currentUser, onLogout, stats }) => {
  
  if (!currentUser) {
    return null;
  }
  
  const isClient = currentUser.role === 'client';

  const professionalNav = [
    { view: 'dashboard', label: t.dashboard, icon: DashboardIcon },
    { view: 'reels', label: t.reels, icon: VideoCameraIcon },
    { view: 'projects', label: t.findWork, icon: BriefcaseIcon },
    { view: 'people', label: t.people, icon: UserGroupIcon },
    { view: 'chat', label: t.chat, icon: ChatIcon, notificationCount: stats.unreadMessages },
    { view: 'settings', label: t.settings, icon: SettingsIcon },
  ];

  const clientNav = [
     { view: 'dashboard', label: t.dashboard, icon: DashboardIcon },
     { view: 'reels', label: t.reels, icon: VideoCameraIcon },
     { view: 'people', label: t.findTalent, icon: UserGroupIcon },
     { view: 'ai-project-planner', label: t.aiProjectPlanner, icon: SparklesIcon },
     { view: 'post-project', label: t.postProject, icon: BriefcaseIcon },
     { view: 'chat', label: t.chat, icon: ChatIcon, notificationCount: stats.unreadMessages },
     { view: 'settings', label: t.settings, icon: SettingsIcon },
  ];

  const navItems = isClient ? clientNav : professionalNav;


  return (
    <nav className="w-full bg-light-card dark:bg-dark-card rounded-xl shadow-lg flex flex-col h-fit lg:h-[calc(100vh-8rem)] lg:fixed lg:top-28 lg:w-80 lg:overflow-y-auto">
      <UserProfile user={currentUser} t={t} />

      <div className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.view}>
              <button
                onClick={() => setCurrentView(item.view as View)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left font-semibold transition-all duration-200 transform hover:scale-105 ${
                  currentView === item.view
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 dark:text-dark-subtle hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center space-x-4">
                    <item.icon className="w-6 h-6" />
                    <span>{item.label}</span>
                </div>
                {'notificationCount' in item && item.notificationCount > 0 && (
                    <span className="bg-accent text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                        {item.notificationCount}
                    </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <h4 className="font-semibold text-sm uppercase text-gray-400 dark:text-gray-500 mb-3">{t.myWorkspace}</h4>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-1 lg:grid-cols-1 xl:grid-cols-1">
            <StatCard label={isClient ? t.myPostedProjects : t.activeProjects} value={stats.activeProjects} icon={BriefcaseIcon} />
            <StatCard label={t.inbox} value={stats.unreadMessages} icon={ChatIcon} />
            <StatCard label={t.followers} value={stats.followers} icon={UsersIcon} />
        </div>
      </div>
      
       <div className="mt-auto p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
          <button
              onClick={() => setCurrentView('my-profile')}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left font-semibold transition-colors duration-200 text-gray-600 dark:text-dark-subtle hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <UserCircleIcon className="w-6 h-6" />
              <span>{t.viewMyProfile}</span>
            </button>
           <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left font-semibold transition-colors duration-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
            >
              <ArrowRightOnRectangleIcon className="w-6 h-6" />
              <span>{t.logout}</span>
            </button>
       </div>

    </nav>
  );
};
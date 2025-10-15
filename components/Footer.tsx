
import React from 'react';
import { Translation, View, User } from '../types';
import { GlobeIcon, TwitterIcon, FacebookIcon, InstagramIcon, GitHubIcon } from './Icons';

interface FooterProps {
  t: Translation;
  onNavigate: (view: View) => void;
  currentUser: User | null;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigate, currentUser }) => {
  const LinkButton: React.FC<{view: View, label: string}> = ({ view, label }) => (
     <button onClick={() => onNavigate(view)} className="text-gray-300 hover:text-accent transition-colors duration-200 text-left">
        {label}
     </button>
  );

  const isClient = currentUser?.role === 'client';
  const isLoggedIn = !!currentUser;

  return (
    <footer className="bg-primary text-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          <div className="md:col-span-2">
             <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded-lg">
                    <GlobeIcon className="w-6 h-6 text-primary" />
                </div>
                <h1 className="text-2xl font-extrabold text-white">{t.appName}</h1>
             </div>
             <p className="mt-4 text-gray-300 text-sm">{t.footerSlogan}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white uppercase tracking-wider">{t.quickLinks}</h3>
            <ul className="mt-4 space-y-2 flex flex-col items-start">
              <li><LinkButton view="people" label={t.profiles} /></li>
              <li><LinkButton view="projects" label={t.projects} /></li>
              <li><LinkButton view="about-us" label={t.aboutUs} /></li>
              <li><LinkButton view="contact-us" label={t.contactUs} /></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white uppercase tracking-wider">{t.sitemap}</h3>
            <ul className="mt-4 space-y-2 flex flex-col items-start">
              <li><LinkButton view="dashboard" label={t.dashboard} /></li>
              <li><LinkButton view="reels" label={t.reels} /></li>
               {(!isLoggedIn || isClient) && (
                  <>
                    <li><LinkButton view="ai-project-planner" label={t.aiProjectPlanner} /></li>
                    <li><LinkButton view="post-project" label={t.postProject} /></li>
                  </>
              )}
              {isLoggedIn && !isClient && (
                  <>
                    <li><LinkButton view="projects" label={t.findWork} /></li>
                    <li><LinkButton view="people" label={t.people} /></li>
                  </>
              )}
            </ul>
          </div>
          
          <div>
             <h3 className="text-lg font-semibold text-white uppercase tracking-wider">{t.followUs}</h3>
             <div className="flex space-x-4 mt-4">
                <a href="https://x.com/Olivier131942" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors duration-200">
                    <TwitterIcon className="w-6 h-6" />
                </a>
                <a href="https://www.facebook.com/profile.php?id=100086594402875" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors duration-200">
                    <FacebookIcon className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/olivier202581/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors duration-200">
                    <InstagramIcon className="w-6 h-6" />
                </a>
                <a href="https://github.com/otwizerimana413-olivier" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors duration-200">
                    <GitHubIcon className="w-6 h-6" />
                </a>
             </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-blue-800/50 text-center text-sm text-gray-400">
          <p>{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

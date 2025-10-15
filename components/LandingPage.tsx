import React, { useState, useEffect } from 'react';
import { Translation } from '../types';
import { GlobeIcon, UserCircleIcon, BriefcaseIcon, ChatBubbleLeftRightIcon } from './Icons';

interface LandingPageProps {
  t: Translation;
  onLoginClick: () => void;
  onSignUpClick: () => void;
}

const SLIDESHOW_IMAGES = [
  'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1600298099317-3e8131346e54?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1581254752469-80321d593959?q=80&w=1974&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
];

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; text: string; }> = ({ icon, title, text }) => (
    <div className="bg-light-card dark:bg-dark-card p-8 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
        <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-dark dark:text-dark-text mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-dark-subtle">{text}</p>
    </div>
);


export const LandingPage: React.FC<LandingPageProps> = ({ t, onLoginClick, onSignUpClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDESHOW_IMAGES.length);
    }, 7000); // Change image every 7 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="-mt-8 -mx-4 sm:-mx-6 lg:-mx-8">
        <div className="w-full min-h-[80vh] flex items-center justify-center relative animate-fade-in overflow-hidden">
            {SLIDESHOW_IMAGES.map((src, index) => (
            <div
                key={src}
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-2000 ease-in-out ${currentIndex === index ? 'opacity-100 animate-ken-burns' : 'opacity-0'}`}
                style={{ backgroundImage: `url(${src})` }}
            />
            ))}

            <div className="absolute inset-0 bg-black bg-opacity-50"></div>

            <div className="relative text-center p-8 text-white">
                <div className="inline-block bg-primary p-4 rounded-2xl mb-6">
                    <GlobeIcon className="w-12 h-12 text-white" />
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">{t.welcomeTitle}</h1>
                <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md">{t.welcomeSubtitle}</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={onSignUpClick}
                        className="w-full sm:w-auto bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-accent-hover transition-all duration-300 text-lg transform hover:scale-105 shadow-lg"
                    >
                        {t.getStarted}
                    </button>
                    <button
                        onClick={onLoginClick}
                        className="w-full sm:w-auto bg-transparent border-2 border-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-accent hover:text-white transition-all duration-300 text-lg transform hover:scale-105 shadow-lg"
                    >
                        {t.login}
                    </button>
                </div>
            </div>
        </div>
        
        <section className="py-20 bg-light dark:bg-dark">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-dark dark:text-dark-text mb-12">{t.howItWorks}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <FeatureCard icon={<UserCircleIcon className="w-10 h-10"/>} title={t.step1Title} text={t.step1Text} />
                     <FeatureCard icon={<BriefcaseIcon className="w-10 h-10"/>} title={t.step2Title} text={t.step2Text} />
                     <FeatureCard icon={<ChatBubbleLeftRightIcon className="w-10 h-10"/>} title={t.step3Title} text={t.step3Text} />
                </div>
            </div>
        </section>
    </div>
  );
};
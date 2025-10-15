import React from 'react';
import { Translation, View } from '../types';
// Fix: Import UserGroupIcon to resolve reference error.
import { GlobeIcon, LightBulbIcon, CodeBracketIcon, ChatBubbleLeftRightIcon, TranslateIcon, UserGroupIcon } from './Icons';

interface AboutUsProps {
  t: Translation;
  onNavigate: (view: View) => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; text: string; }> = ({ icon, title, text }) => (
    <div className="bg-light dark:bg-dark p-6 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-dark dark:text-dark-text mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-dark-subtle">{text}</p>
    </div>
);

export const AboutUs: React.FC<AboutUsProps> = ({ t, onNavigate }) => {
    return (
        <div className="animate-fade-in space-y-20">
            {/* Hero Section */}
            <section className="text-center py-16 bg-light-card dark:bg-dark-card rounded-xl shadow-lg">
                <div className="container mx-auto px-4">
                     <div className="inline-block bg-primary p-4 rounded-2xl mb-6">
                        <GlobeIcon className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-dark dark:text-dark-text mb-4">{t.aboutUsTitle}</h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-dark-subtle max-w-3xl mx-auto">{t.aboutUsSubtitle}</p>
                </div>
            </section>

            {/* Our Mission Section */}
            <section className="container mx-auto px-4">
                 <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-4">{t.ourMission}</h2>
                    <p className="text-gray-700 dark:text-dark-subtle leading-relaxed">{t.ourMissionText}</p>
                </div>
            </section>

            {/* Our Vision Section */}
            <section className="container mx-auto px-4">
                 <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-4">{t.ourVision}</h2>
                    <p className="text-gray-700 dark:text-dark-subtle leading-relaxed">{t.ourVisionText}</p>
                </div>
            </section>
            
            {/* Features Section */}
            <section className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-dark dark:text-dark-text mb-12">{t.ourFeatures}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard icon={<UserGroupIcon className="w-8 h-8"/>} title={t.feature1Title} text={t.feature1Text} />
                    <FeatureCard icon={<LightBulbIcon className="w-8 h-8"/>} title={t.feature2Title} text={t.feature2Text} />
                    <FeatureCard icon={<ChatBubbleLeftRightIcon className="w-8 h-8"/>} title={t.feature3Title} text={t.feature3Text} />
                    <FeatureCard icon={<TranslateIcon className="w-8 h-8 stroke-current text-primary" />} title={t.feature4Title} text={t.feature4Text} />
                </div>
            </section>

            {/* Meet the Founder Section */}
            <section className="bg-light-card dark:bg-dark-card py-16">
                 <div className="container mx-auto px-4 text-center">
                     <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-8">{t.meetTheFounder}</h2>
                     <div className="inline-block">
                         <img src="https://avatars.githubusercontent.com/u/114942949?v=4" alt={t.founderName} className="w-32 h-32 rounded-full mx-auto mb-4 ring-4 ring-secondary"/>
                         <h3 className="text-2xl font-bold text-dark dark:text-dark-text">{t.founderName}</h3>
                         <p className="text-primary font-semibold">{t.founderTitle}</p>
                     </div>
                 </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 text-center">
                 <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-4">{t.joinOurCommunity}</h2>
                 <p className="text-gray-600 dark:text-dark-subtle max-w-2xl mx-auto mb-8">{t.joinOurCommunityText}</p>
                 <button 
                    onClick={() => onNavigate('dashboard')}
                    className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-hover transition-colors duration-200 text-lg">
                    {t.getStarted}
                 </button>
            </section>
        </div>
    );
};
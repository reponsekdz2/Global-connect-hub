

import React, { useState } from 'react';
import { Profile, Translation } from '../types';
import { generateBio } from '../services/geminiService';
import { SparklesIcon, UserGroupIcon, BriefcaseIcon } from './Icons';
import { Spinner } from './Spinner';

interface CreateProfileFormProps {
  t: Translation;
  onProfileCreate: (profile: Omit<Profile, 'id' | 'followers' | 'following' | 'verified' | 'followerIds' | 'followingIds' | 'createdAt'>) => void;
}

const RoleSelector: React.FC<{
  selectedRole: 'professional' | 'client';
  onSelectRole: (role: 'professional' | 'client') => void;
  t: Translation;
}> = ({ selectedRole, onSelectRole, t }) => {
  const baseClasses = "flex-1 p-4 rounded-lg border-2 text-center cursor-pointer transition-all duration-300";
  const selectedClasses = "bg-primary border-primary text-white shadow-lg";
  const unselectedClasses = "bg-light dark:bg-dark border-gray-300 dark:border-gray-600 hover:border-primary";

  return (
    <div className="space-y-2">
        <label className="block text-sm font-medium text-center text-gray-700 dark:text-dark-subtle">{t.roleSelection}</label>
        <div className="flex gap-4">
            <div onClick={() => onSelectRole('professional')} className={`${baseClasses} ${selectedRole === 'professional' ? selectedClasses : unselectedClasses}`}>
                <BriefcaseIcon className="w-8 h-8 mx-auto mb-2" />
                <span className="font-semibold">{t.roleProfessional}</span>
            </div>
            <div onClick={() => onSelectRole('client')} className={`${baseClasses} ${selectedRole === 'client' ? selectedClasses : unselectedClasses}`}>
                <UserGroupIcon className="w-8 h-8 mx-auto mb-2" />
                <span className="font-semibold">{t.roleClient}</span>
            </div>
        </div>
    </div>
  );
};

const ProgressBar: React.FC<{ currentStep: number; totalSteps: number, t: Translation }> = ({ currentStep, totalSteps, t }) => {
    const stepLabels = [t.accountType, t.basicInfo, t.yourBio];
    return (
        <div className="mb-8">
            <div className="flex justify-between mb-2">
                {stepLabels.map((label, index) => (
                    <div key={label} className={`text-xs text-center ${index + 1 <= currentStep ? 'font-bold text-primary' : 'text-gray-400'}`}>
                        {label}
                    </div>
                ))}
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                    className="bg-primary h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
                ></div>
            </div>
        </div>
    );
}


export const CreateProfileForm: React.FC<CreateProfileFormProps> = ({ t, onProfileCreate }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'professional' | 'client'>('professional');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [skills, setSkills] = useState('');
  const [bio, setBio] = useState('');
  const [bioPrompt, setBioPrompt] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'RWF'>('USD');
  const [isGenerating, setIsGenerating] = useState(false);

  const totalSteps = 3;

  const handleGenerateBio = async () => {
    if (!bioPrompt) return;
    setIsGenerating(true);
    try {
      const generated = await generateBio(bioPrompt, role);
      setBio(generated);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < totalSteps) {
        nextStep();
        return;
    }
    const newProfile: Omit<Profile, 'id' | 'followers' | 'following' | 'verified' | 'followerIds' | 'followingIds' | 'createdAt'> = {
      name,
      email,
      role,
      title: role === 'professional' ? title : name,
      companyName: role === 'client' ? companyName : undefined,
      country,
      skills: role === 'professional' ? skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      bio,
      imageUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      hourlyRate: role === 'professional' ? Number(hourlyRate) : 0,
      currency,
    };
    onProfileCreate(newProfile);
  };

  return (
    <div className="max-w-2xl mx-auto bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-lg animate-fade-in-up">
      <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-2 text-center">{t.signUpTitle}</h2>
      <p className="text-center text-gray-500 dark:text-dark-subtle mb-6">{t.step} {step} / {totalSteps}</p>
      
      <ProgressBar currentStep={step} totalSteps={totalSteps} t={t} />

      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
            <div className="animate-fade-in">
                <RoleSelector selectedRole={role} onSelectRole={setRole} t={t} />
            </div>
        )}
        
        {step === 2 && (
            <div className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.name}</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                  </div>
                  {role === 'professional' ? (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.jobTitle}</label>
                      <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.companyName}</label>
                      <input type="text" value={companyName} onChange={e => setCompanyName(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                    </div>
                  )}
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.email}</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.password}</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.country}</label>
                  <input type="text" value={country} onChange={e => setCountry(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                </div>
            </div>
        )}
        
        {step === 3 && (
            <div className="animate-fade-in space-y-6">
                {role === 'professional' && (
                  <>
                    <div className="flex items-end space-x-4">
                        <div className="flex-grow">
                            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.hourlyRate}</label>
                            <input type="number" value={hourlyRate} onChange={e => setHourlyRate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.currency}</label>
                            <select value={currency} onChange={e => setCurrency(e.target.value as 'USD' | 'RWF')} className="mt-1 block w-full pl-3 pr-10 py-2 rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary">
                            <option>USD</option>
                            <option>RWF</option>
                            </select>
                        </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.skills}</label>
                      <input type="text" value={skills} onChange={e => setSkills(e.target.value)} placeholder={t.skillsPlaceholder} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                    </div>
                  </>
                )}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.bioPrompt}</label>
                    <div className="flex items-center space-x-2">
                        <input type="text" value={bioPrompt} onChange={e => setBioPrompt(e.target.value)} placeholder={t.bioPromptPlaceholder} className="flex-grow block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                        <button type="button" onClick={handleGenerateBio} disabled={isGenerating || !bioPrompt} className="flex-shrink-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-secondary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105">
                           {isGenerating ? <Spinner/> : <SparklesIcon className="w-5 h-5 mr-2 -ml-1"/>}
                           {isGenerating ? t.generating : t.generateWithAI}
                        </button>
                    </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.bio}</label>
                  <textarea value={bio} onChange={e => setBio(e.target.value)} rows={5} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"></textarea>
                </div>
            </div>
        )}

        <div className="flex justify-between pt-4">
            {step > 1 ? (
              <button type="button" onClick={prevStep} className="bg-gray-200 dark:bg-gray-600 text-dark dark:text-dark-text font-bold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                {t.previous}
              </button>
            ) : <div></div>}
             <button type="submit" className="bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent-hover transition-colors transform hover:scale-105">
                {step === totalSteps ? t.completeRegistration : t.next}
            </button>
        </div>
      </form>
    </div>
  );
};
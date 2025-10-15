import React, { useState, useEffect } from 'react';
import { Profile, Translation } from '../types';
import { generateBio } from '../services/geminiService';
import { SparklesIcon } from './Icons';
import { Spinner } from './Spinner';

interface EditProfileFormProps {
  t: Translation;
  profile: Profile;
  onProfileUpdate: (profile: Profile) => void;
  onCancel: () => void;
}

export const EditProfileForm: React.FC<EditProfileFormProps> = ({ t, profile, onProfileUpdate, onCancel }) => {
  const [formData, setFormData] = useState({
      name: profile.name,
      title: profile.title,
      country: profile.country,
      skills: profile.skills.join(', '),
      bio: profile.bio,
      hourlyRate: String(profile.hourlyRate),
      currency: profile.currency,
  });
  const [bioPrompt, setBioPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateBio = async () => {
    if (!bioPrompt) return;
    setIsGenerating(true);
    try {
      // Fix: Pass the user's role to the generateBio function.
      const generated = await generateBio(bioPrompt, profile.role);
      setFormData(prev => ({...prev, bio: generated}));
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile: Profile = {
      ...profile,
      ...formData,
      skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
      hourlyRate: Number(formData.hourlyRate),
      currency: formData.currency as 'USD' | 'RWF',
    };
    onProfileUpdate(updatedProfile);
  };

  return (
    <div className="max-w-2xl mx-auto bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-lg animate-fade-in">
      <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-6">{t.editProfile}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.name}</label>
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.jobTitle}</label>
            <input type="text" name="title" value={formData.title} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
          </div>
        </div>
        
        <div className="flex items-end space-x-4">
            <div className="flex-grow">
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.hourlyRate}</label>
                <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.currency}</label>
                <select name="currency" value={formData.currency} onChange={handleInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary">
                    <option>USD</option>
                    <option>RWF</option>
                </select>
            </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.country}</label>
          <input type="text" name="country" value={formData.country} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.skills}</label>
          <input type="text" name="skills" value={formData.skills} onChange={handleInputChange} placeholder={t.skillsPlaceholder} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
        </div>

        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.bioPrompt}</label>
            <div className="flex items-center space-x-2">
                <input type="text" value={bioPrompt} onChange={e => setBioPrompt(e.target.value)} placeholder={t.bioPromptPlaceholder} className="flex-grow block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                <button type="button" onClick={handleGenerateBio} disabled={isGenerating || !bioPrompt} className="flex-shrink-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-accent hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105">
                   {isGenerating ? <Spinner/> : <SparklesIcon className="w-5 h-5 mr-2 -ml-1"/>}
                   {isGenerating ? t.generating : t.generateWithAI}
                </button>
            </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.bio}</label>
          <textarea name="bio" value={formData.bio} onChange={handleInputChange} rows={5} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"></textarea>
        </div>

        <div className="flex justify-end space-x-4">
          <button type="button" onClick={onCancel} className="py-3 px-6 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-lg font-bold text-dark dark:text-dark-text bg-white dark:bg-dark-card hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400">
            {t.back}
          </button>
          <button type="submit" className="py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-hover">
            {t.updateProfile}
          </button>
        </div>
      </form>
    </div>
  );
};

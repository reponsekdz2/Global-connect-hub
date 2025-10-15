import React, { useState, useEffect } from 'react';
import { Project, Translation, User, ProjectPlan } from '../types';
import { generateProjectDescription } from '../services/geminiService';
import { SparklesIcon } from './Icons';
import { Spinner } from './Spinner';

interface PostProjectFormProps {
  t: Translation;
  onProjectCreate: (project: Omit<Project, 'id' | 'comments' | 'authorId' | 'createdAt'>) => void;
  initialData?: ProjectPlan | null;
  clearInitialData?: () => void;
  currentUser: User | null;
}

export const PostProjectForm: React.FC<PostProjectFormProps> = ({ t, onProjectCreate, initialData, clearInitialData, currentUser }) => {
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState(currentUser?.name || '');
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'RWF'>('USD');
  const [tags, setTags] = useState('');
  const [description, setDescription] = useState('');
  const [projectPrompt, setProjectPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setTags(initialData.skills.join(', '));
      setBudget(String(initialData.budget.max));
      setCurrency(initialData.budget.currency);
      if (currentUser) {
        setClientName(currentUser.name);
      }
      if (clearInitialData) {
        clearInitialData();
      }
    }
  }, [initialData, clearInitialData, currentUser]);

  const handleGenerateDescription = async () => {
    if (!projectPrompt) return;
    setIsGenerating(true);
    try {
      const generated = await generateProjectDescription(projectPrompt);
      setDescription(generated);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProject: Omit<Project, 'id' | 'comments' | 'authorId' | 'createdAt'> = {
      title,
      clientName,
      budget: Number(budget),
      currency,
      tags: tags.split(',').map(s => s.trim()).filter(Boolean),
      description,
    };
    onProjectCreate(newProject);
  };

  return (
    <div className="max-w-2xl mx-auto bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-lg animate-fade-in">
      <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-6">{t.postProject}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.projectName}</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.clientName}</label>
          <input type="text" value={clientName} onChange={e => setClientName(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
        </div>
        <div className="flex items-end space-x-4">
          <div className="flex-grow">
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.budget}</label>
            <input type="number" value={budget} onChange={e => setBudget(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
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
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.projectTags}</label>
          <input type="text" value={tags} onChange={e => setTags(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
        </div>
        
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.projectPrompt}</label>
            <div className="flex items-center space-x-2">
                <input type="text" value={projectPrompt} onChange={e => setProjectPrompt(e.target.value)} placeholder={t.projectPrompt} className="flex-grow block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                <button type="button" onClick={handleGenerateDescription} disabled={isGenerating || !projectPrompt} className="flex-shrink-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-secondary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
                   {isGenerating ? <Spinner/> : <SparklesIcon className="w-5 h-5 mr-2 -ml-1"/>}
                   {isGenerating ? t.generating : t.generateWithAI}
                </button>
            </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.projectDescription}</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} rows={7} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"></textarea>
        </div>

        <div>
          <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-hover">
            {t.postNewProject}
          </button>
        </div>
      </form>
    </div>
  );
};
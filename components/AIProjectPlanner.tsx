import React, { useState } from 'react';
import { Translation, ProjectPlan } from '../types';
import { generateProjectPlan } from '../services/geminiService';
import { SparklesIcon } from './Icons';
import { Spinner } from './Spinner';

interface AIProjectPlannerProps {
  t: Translation;
  onPlanGenerated: (plan: ProjectPlan) => void;
}

const PlanSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-light dark:bg-dark rounded-lg p-4">
    <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
    <div className="text-sm space-y-2 text-gray-700 dark:text-dark-subtle">{children}</div>
  </div>
);

export const AIProjectPlanner: React.FC<AIProjectPlannerProps> = ({ t, onPlanGenerated }) => {
  const [idea, setIdea] = useState('');
  const [plan, setPlan] = useState<ProjectPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!idea) return;
    setIsLoading(true);
    setError(null);
    setPlan(null);
    try {
      const result = await generateProjectPlan(idea);
      if (result) {
        setPlan(result);
      } else {
        setError('Failed to generate a plan. The AI may be busy, please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center">
        <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
            <SparklesIcon className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-3xl font-bold text-dark dark:text-dark-text">{t.aiWelcomeTitle}</h2>
        <p className="text-gray-500 dark:text-dark-subtle mt-2 max-w-2xl mx-auto">{t.aiWelcomeSubtitle}</p>
      </div>

      <div className="bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-lg">
        <div className="space-y-2">
          <label className="block text-lg font-semibold text-gray-700 dark:text-dark-subtle">{t.yourProjectIdea}</label>
          <textarea
            value={idea}
            onChange={e => setIdea(e.target.value)}
            placeholder={t.projectIdeaPlaceholder}
            rows={4}
            className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary text-lg"
          />
        </div>
        <button
          onClick={handleGenerate}
          disabled={isLoading || !idea}
          className="mt-4 w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? <Spinner /> : <SparklesIcon className="w-6 h-6 mr-2 -ml-1" />}
          {isLoading ? t.generating : t.generateBusinessPlan}
        </button>
      </div>
      
      {error && <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div>}

      {plan && (
        <div className="bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-lg animate-fade-in space-y-6">
            <h2 className="text-2xl font-bold text-dark dark:text-dark-text text-center mb-4">{plan.title}</h2>
            
            <p className="text-gray-600 dark:text-dark-subtle leading-relaxed text-center border-b dark:border-gray-700 pb-6">{plan.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PlanSection title={t.keyFeatures}>
                    <ul className="list-disc list-inside">
                        {plan.keyFeatures.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </PlanSection>
                 <PlanSection title={t.recommendedSkills}>
                    <div className="flex flex-wrap gap-2">
                        {plan.skills.map((item, i) => <span key={i} className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">{item}</span>)}
                    </div>
                </PlanSection>
                <PlanSection title={t.budgetEstimation}>
                    <p className="text-xl font-bold text-primary">{new Intl.NumberFormat('en-US', { style: 'currency', currency: plan.budget.currency }).format(plan.budget.min)} - {new Intl.NumberFormat('en-US', { style: 'currency', currency: plan.budget.currency }).format(plan.budget.max)}</p>
                </PlanSection>
                 <PlanSection title={t.timeline}>
                    <p className="font-semibold">{plan.timeline}</p>
                </PlanSection>
            </div>
            
             <div className="border-t dark:border-gray-700 pt-6">
                <h3 className="text-2xl font-bold text-dark dark:text-dark-text text-center mb-4">{t.businessStrategy}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <PlanSection title={t.targetAudience}><p>{plan.businessPlan.targetAudience}</p></PlanSection>
                     <PlanSection title={t.monetization}><p>{plan.businessPlan.monetization}</p></PlanSection>
                     <PlanSection title={t.marketing}><p>{plan.businessPlan.marketing}</p></PlanSection>
                </div>
            </div>

            <button
                onClick={() => onPlanGenerated(plan)}
                className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-hover"
            >
               {t.createProjectFromPlan}
            </button>
        </div>
      )}
    </div>
  );
};
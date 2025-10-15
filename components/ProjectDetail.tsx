import React, { useState } from 'react';
import { Project, Translation, Profile, User, Comment } from '../types';
import { ArrowLeftIcon, PaperAirplaneIcon, TranslateIcon } from './Icons';
import { Spinner } from './Spinner';

interface ProjectDetailProps {
  project: Project;
  t: Translation;
  profiles: Profile[];
  currentUser: User | null;
  onBack: () => void;
  onInitiateChat: () => void;
  onPostComment: (text: string) => void;
  onTranslateComment: (commentId: number) => void;
  followingIds: Set<number>;
  onFollowToggle: (profileId: number) => void;
  onViewProfile: (profile: Profile) => void;
}

const CommentItem: React.FC<{
    comment: Comment;
    author: Profile | undefined;
    t: Translation;
    onTranslate: () => void;
    isTranslating: boolean;
}> = ({ comment, author, t, onTranslate, isTranslating }) => {
    if (!author) return null;
    return (
        <div className="flex items-start space-x-4">
            <img src={author.imageUrl} alt={author.name} className="w-10 h-10 rounded-full object-cover" />
            <div className="flex-1">
                <div className="bg-light dark:bg-dark p-3 rounded-lg">
                    <div className="flex items-center justify-between">
                        <p className="font-bold text-dark dark:text-dark-text">{author.name}</p>
                        <p className="text-xs text-gray-500 dark:text-dark-subtle">{new Date(comment.timestamp).toLocaleDateString()}</p>
                    </div>
                    <p className="text-gray-700 dark:text-dark-subtle mt-1">{comment.text}</p>
                    {comment.translatedText && (
                        <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                             <p className="text-sm text-secondary italic">{comment.translatedText}</p>
                        </div>
                    )}
                </div>
                {!comment.translatedText && (
                    <button onClick={onTranslate} disabled={isTranslating} className="text-xs flex items-center space-x-1 text-primary hover:underline mt-1 disabled:opacity-50">
                        {isTranslating ? <Spinner/> : <TranslateIcon className="w-4 h-4" />}
                        <span>{t.translate}</span>
                    </button>
                )}
            </div>
        </div>
    );
}

const CommentSection: React.FC<{
    project: Project;
    t: Translation;
    profiles: Profile[];
    currentUser: User | null;
    onPostComment: (text: string) => void;
    onTranslateComment: (commentId: number) => void;
}> = ({ project, t, profiles, currentUser, onPostComment, onTranslateComment }) => {
    const [newComment, setNewComment] = useState('');
    const [translatingId, setTranslatingId] = useState<number | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newComment.trim() && currentUser) {
            onPostComment(newComment.trim());
            setNewComment('');
        }
    };

    const handleTranslate = async (commentId: number) => {
        setTranslatingId(commentId);
        await onTranslateComment(commentId);
        setTranslatingId(null);
    }

    return (
        <div className="mt-8 pt-6 border-t dark:border-gray-700">
            <h3 className="text-2xl font-bold text-dark dark:text-dark-text mb-4">{t.comments} ({project.comments.length})</h3>
            <div className="space-y-4 mb-6">
                {project.comments.length > 0 ? (
                    project.comments.map(comment => (
                        <CommentItem 
                            key={comment.id}
                            comment={comment}
                            author={profiles.find(p => p.id === comment.authorId)}
                            t={t}
                            onTranslate={() => handleTranslate(comment.id)}
                            isTranslating={translatingId === comment.id}
                        />
                    ))
                ) : (
                    <p className="text-gray-500 dark:text-dark-subtle text-center py-4">{t.noComments}</p>
                )}
            </div>
            {currentUser && (
                <form onSubmit={handleSubmit} className="flex items-start space-x-3">
                    <img src={currentUser.imageUrl} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder={t.addComment}
                            rows={3}
                            className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"
                        />
                        <button type="submit" className="mt-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors text-sm flex items-center space-x-2">
                             <PaperAirplaneIcon className="w-4 h-4"/>
                             <span>{t.postComment}</span>
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, t, profiles, currentUser, onBack, onInitiateChat, onPostComment, onTranslateComment }) => {
  return (
    <div className="max-w-4xl mx-auto bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-2xl animate-fade-in">
       <button onClick={onBack} className="flex items-center space-x-2 text-primary font-semibold mb-6 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        <span>{t.back}</span>
      </button>

      <h2 className="text-4xl font-extrabold text-dark dark:text-dark-text mb-2">{project.title}</h2>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-gray-500 dark:text-dark-subtle mb-6 border-b dark:border-gray-700 pb-4">
        <div className="mb-2 sm:mb-0">
            <span className="font-semibold">{t.postedBy}:</span> {project.clientName}
        </div>
         <div>
            <span className="font-semibold">{t.budget}:</span> <span className="text-primary font-bold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: project.currency, maximumFractionDigits: 0 }).format(project.budget)}</span>
        </div>
      </div>
          
      <h3 className="text-2xl font-bold text-dark dark:text-dark-text mb-3">{t.projectDescription}</h3>
      <p className="text-gray-600 dark:text-dark-subtle leading-relaxed mb-6 whitespace-pre-wrap">{project.description}</p>

      <h3 className="text-2xl font-bold text-dark dark:text-dark-text mb-3">{t.projectTags}</h3>
      <div className="flex flex-wrap gap-3 mb-8">
        {project.tags.map((tag) => (
          <span key={tag} className="bg-accent/10 text-accent-hover text-md font-bold px-4 py-2 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <button 
        onClick={onInitiateChat}
        className="w-full md:w-auto bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-hover transition-colors duration-200 text-lg"
      >
        {t.applyNow}
      </button>

      <CommentSection 
        project={project}
        t={t}
        profiles={profiles}
        currentUser={currentUser}
        onPostComment={onPostComment}
        onTranslateComment={onTranslateComment}
      />
    </div>
  );
};
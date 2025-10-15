

import React from 'react';
import { Profile, Translation, User } from '../types';
import { PinIcon, ChatIcon, MagnifyingGlassIcon } from './Icons';

interface ProfileCardProps {
  profile: Profile;
  t: Translation;
  currentUser: User | null;
  onViewProfile: (profile: Profile) => void;
  onSendMessage: (profileId: number) => void;
  onFollowToggle: (profileId: number) => void;
  followingIds: Set<number>;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, t, currentUser, onViewProfile, onSendMessage, onFollowToggle, followingIds }) => {
  const isOwnProfile = currentUser?.id === profile.id;
  const isFollowing = followingIds.has(profile.id);

  return (
    <div className="bg-light-card dark:bg-dark-card rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-in-out">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4 mb-4">
                <img
                    className="w-20 h-20 rounded-full object-cover ring-4 ring-primary"
                    src={profile.imageUrl}
                    alt={profile.name}
                />
                <div>
                    <h3 className="text-xl font-bold text-dark dark:text-dark-text">{profile.name}</h3>
                    <p className="text-primary font-semibold">{profile.title}</p>
                    <div className="flex items-center text-gray-500 dark:text-dark-subtle mt-1">
                    <PinIcon className="w-4 h-4 mr-1"/>
                    <p className="text-sm">{profile.country}</p>
                    </div>
                </div>
            </div>
            {!isOwnProfile && currentUser && (
                <button onClick={() => onSendMessage(profile.id)} className="p-2 rounded-full text-primary hover:bg-primary/10 transition-colors">
                    <ChatIcon className="w-6 h-6"/>
                </button>
            )}
        </div>
        <p className="text-gray-600 dark:text-dark-subtle text-sm mb-4 leading-relaxed h-10 overflow-hidden">{profile.bio.substring(0, 80)}...</p>
        <div className="flex flex-wrap gap-2 mb-6 h-8 overflow-hidden">
          {profile.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">
              {skill}
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-2 mt-auto">
            <button 
            onClick={() => onViewProfile(profile)}
            className="flex-1 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors duration-200"
            >
            {t.viewProfile}
            </button>
            {!isOwnProfile && currentUser && (
                <button
                onClick={() => onFollowToggle(profile.id)}
                className={`font-bold py-2 px-4 rounded-lg transition-colors duration-200 ${
                    isFollowing 
                    ? 'bg-accent/20 text-accent-hover hover:bg-accent/30'
                    : 'bg-gray-200 dark:bg-gray-600 text-dark dark:text-dark-text hover:bg-gray-300 dark:hover:bg-gray-500'
                }`}
                >
                {isFollowing ? t.unfollow : t.follow}
                </button>
            )}
        </div>
      </div>
    </div>
  );
};


interface PeopleViewProps {
  profiles: Profile[];
  t: Translation;
  currentUser: User | null;
  followingIds: Set<number>;
  onViewProfile: (profile: Profile) => void;
  onFollowToggle: (profileId: number) => void;
  onSendMessage: (profileId: number) => void;
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
}

// Fix: Changed from const arrow function to a function declaration to allow attaching a static property.
export function PeopleView({ profiles, t, currentUser, followingIds, onViewProfile, onFollowToggle, onSendMessage, searchTerm, onSearchTermChange }: PeopleViewProps) {
  const isClient = currentUser?.role === 'client';
  
  return (
    <div className="space-y-8 animate-fade-in">
        <h2 className="text-3xl font-bold text-dark dark:text-dark-text">{isClient ? t.findTalent : t.people}</h2>
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
                type="text"
                placeholder={t.searchProfilesPlaceholder}
                value={searchTerm}
                onChange={(e) => onSearchTermChange(e.target.value)}
                className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary pl-10 py-3"
            />
        </div>
        {profiles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
              {profiles.map(profile => (
                  <ProfileCard 
                      key={profile.id} 
                      profile={profile} 
                      t={t} 
                      onViewProfile={onViewProfile}
                      onSendMessage={onSendMessage}
                      currentUser={currentUser}
                      onFollowToggle={onFollowToggle}
                      followingIds={followingIds}
                  />
              ))}
        </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-dark-subtle py-10">{t.noResultsFound}</p>
        )}
    </div>
  );
}

// Expose ProfileCard for use in Dashboard
PeopleView.ProfileCard = ProfileCard;
import React, { useState } from 'react';
import { Profile, Translation, User, Project, Review } from '../types';
// Fix: Removed unused StarIcon as StarIconSolid and added StarIcon to the import list.
import { ArrowLeftIcon, PinIcon, CheckCircleIcon, BriefcaseIcon, StarIcon } from './Icons';

interface ProfileDetailProps {
  profile: Profile;
  t: Translation;
  allProfiles: Profile[];
  allProjects: Project[];
  onBack: () => void;
  onInitiateChat: () => void;
  currentUser: User | null;
  followingIds: Set<number>;
  onFollowToggle: (profileId: number) => void;
  onEditProfile: () => void;
  onViewProject: (project: Project) => void;
}

const StarRating: React.FC<{rating: number}> = ({ rating }) => (
    <div className="flex">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
        ))}
    </div>
)

const ProfileListItem: React.FC<{
    profile: Profile,
    currentUser: User | null,
    isFollowing: boolean,
    onFollowToggle: (profileId: number) => void,
    t: Translation
}> = ({ profile, currentUser, isFollowing, onFollowToggle, t }) => {
    const isOwnProfile = currentUser?.id === profile.id;

    return (
        <div className="flex items-center justify-between p-3 hover:bg-light dark:hover:bg-dark rounded-lg">
            <div className="flex items-center space-x-3">
                <img src={profile.imageUrl} alt={profile.name} className="w-12 h-12 rounded-full object-cover"/>
                <div>
                    <p className="font-bold text-dark dark:text-dark-text">{profile.name}</p>
                    <p className="text-sm text-gray-500 dark:text-dark-subtle">{profile.title}</p>
                </div>
            </div>
            {!isOwnProfile && currentUser && (
                 <button 
                  onClick={() => onFollowToggle(profile.id)}
                  className={`font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm transform hover:scale-105 ${
                    isFollowing 
                      ? 'bg-accent/20 text-accent-hover hover:bg-accent/30'
                      : 'bg-gray-200 dark:bg-gray-600 text-dark dark:text-dark-text hover:bg-gray-300 dark:hover:bg-gray-500'
                  }`}
                >
                  {isFollowing ? t.unfollow : t.follow}
                </button>
            )}
        </div>
    );
};

export const ProfileDetail: React.FC<ProfileDetailProps> = ({ profile, t, allProfiles, allProjects, onBack, onInitiateChat, currentUser, followingIds, onFollowToggle, onEditProfile, onViewProject }) => {
  const isOwnProfile = currentUser?.id === profile.id;
  const isClientProfile = profile.role === 'client';
  const [activeTab, setActiveTab] = useState('bio');

  const followers = allProfiles.filter(p => profile.followerIds.includes(p.id));
  const following = allProfiles.filter(p => profile.followingIds.includes(p.id));
  const postedProjects = allProjects.filter(p => p.authorId === profile.id);

  const TabButton: React.FC<{tabName: string, label: string, isVisible?: boolean}> = ({ tabName, label, isVisible = true }) => {
      if (!isVisible) return null;
      return (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`px-4 py-2 font-semibold rounded-t-lg transition-colors ${activeTab === tabName ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-primary'}`}
        >
            {label}
        </button>
      );
  };
  
  const getReviewer = (id: number) => allProfiles.find(p => p.id === id);


  return (
    <div className="max-w-4xl mx-auto bg-light-card dark:bg-dark-card p-8 rounded-xl shadow-2xl animate-fade-in">
      <button onClick={onBack} className="flex items-center space-x-2 text-primary font-semibold mb-6 hover:underline">
        <ArrowLeftIcon className="w-5 h-5" />
        <span>{t.back}</span>
      </button>

      <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8 mb-8">
        <img
          className="w-32 h-32 rounded-full object-cover ring-4 ring-accent mb-4 md:mb-0"
          src={profile.imageUrl}
          alt={profile.name}
        />
        <div className="text-center md:text-left flex-grow">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <h2 className="text-4xl font-extrabold text-dark dark:text-dark-text">{isClientProfile ? profile.companyName : profile.name}</h2>
            {profile.verified && <CheckCircleIcon className="w-7 h-7 text-primary" title={t.verified} />}
          </div>
          <p className="text-xl text-primary font-semibold mt-1">{profile.title}</p>
          <div className="flex items-center justify-center md:justify-start text-gray-500 dark:text-dark-subtle mt-2">
            <PinIcon className="w-5 h-5 mr-2"/>
            <p>{profile.country}</p>
          </div>
           {!isClientProfile && (
            <div className="mt-2">
                <span className="text-primary font-bold text-lg">{new Intl.NumberFormat('en-US', { style: 'currency', currency: profile.currency, maximumFractionDigits: 0 }).format(profile.hourlyRate)} / hr</span>
            </div>
           )}
          <div className="mt-4 flex justify-center md:justify-start space-x-4">
              <div className="text-center">
                  <p className="font-bold text-lg text-dark dark:text-dark-text">{profile.followers}</p>
                  <p className="text-sm text-gray-500 dark:text-dark-subtle">{t.followers}</p>
              </div>
              <div className="text-center">
                  <p className="font-bold text-lg text-dark dark:text-dark-text">{profile.following}</p>
                  <p className="text-sm text-gray-500 dark:text-dark-subtle">{t.following}</p>
              </div>
          </div>
        </div>
        <div className="mt-6 md:mt-0 flex flex-col md:items-end space-y-3 w-full md:w-auto">
             {!isOwnProfile ? (
                <button 
                    onClick={onInitiateChat}
                    className="w-full md:w-auto bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-hover transition-colors duration-200 text-lg transform hover:scale-105"
                >
                    {t.contact}
                </button>
             ) : (
                <button 
                    onClick={onEditProfile}
                    className="w-full md:w-auto bg-gray-200 dark:bg-gray-600 text-dark dark:text-dark-text font-bold py-3 px-8 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-200 text-lg transform hover:scale-105"
                >
                    {t.editProfile}
                </button>
             )}

             {!isOwnProfile && currentUser && (
                <button 
                  onClick={() => onFollowToggle(profile.id)}
                  className={`w-full md:w-auto font-bold py-3 px-8 rounded-lg transition-colors duration-200 text-lg transform hover:scale-105 ${
                    followingIds.has(profile.id)
                      ? 'bg-accent text-white hover:bg-accent-hover'
                      : 'bg-gray-200 dark:bg-gray-600 text-dark dark:text-dark-text hover:bg-gray-300 dark:hover:bg-gray-500'
                  }`}
                >
                  {followingIds.has(profile.id) ? t.unfollow : t.follow}
                </button>
             )}
        </div>
      </div>

      <div className="border-t dark:border-gray-700 pt-6">
        <div className="flex border-b dark:border-gray-700 mb-6">
            <TabButton tabName="bio" label={t.bio} />
            <TabButton tabName="reviews" label={`${t.clientReviews} (${profile.reviews?.length || 0})`} isVisible={!isClientProfile} />
            <TabButton tabName="projects" label={`${t.projects} (${postedProjects.length})`} isVisible={isClientProfile} />
            <TabButton tabName="followers" label={`${t.followersList} (${profile.followers})`} />
            <TabButton tabName="following" label={`${t.followingList} (${profile.following})`} />
        </div>
        
        {activeTab === 'bio' && (
             <div className="animate-fade-in">
                <p className="text-gray-600 dark:text-dark-subtle leading-relaxed mb-6 whitespace-pre-wrap">{profile.bio}</p>
                {!isClientProfile && profile.skills.length > 0 && (
                    <>
                        <h3 className="text-2xl font-bold text-dark dark:text-dark-text mb-3">{t.skills}</h3>
                        <div className="flex flex-wrap gap-3 mb-8">
                        {profile.skills.map((skill) => (
                            <span key={skill} className="bg-primary/10 text-primary text-md font-bold px-4 py-2 rounded-full">
                            {skill}
                            </span>
                        ))}
                        </div>
                    </>
                )}
            </div>
        )}

        {activeTab === 'reviews' && !isClientProfile && (
            <div className="space-y-6 animate-fade-in max-h-96 overflow-y-auto">
                {profile.reviews && profile.reviews.length > 0 ? (
                    profile.reviews.map(review => {
                        const reviewer = getReviewer(review.reviewerId);
                        if (!reviewer) return null;
                        return (
                            <div key={review.reviewerId} className="bg-light dark:bg-dark p-4 rounded-lg">
                                <div className="flex items-start space-x-4">
                                    <img src={reviewer.imageUrl} alt={reviewer.name} className="w-12 h-12 rounded-full object-cover" />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-bold text-dark dark:text-dark-text">{reviewer.name}</p>
                                                <p className="text-sm text-gray-500 dark:text-dark-subtle">{reviewer.title}</p>
                                            </div>
                                            <StarRating rating={review.rating} />
                                        </div>
                                        <p className="text-gray-600 dark:text-dark-subtle mt-2 italic">"{review.text}"</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                ) : (
                    <p className="text-gray-500 dark:text-dark-subtle">{t.noReviews}</p>
                )}
            </div>
        )}

        {activeTab === 'projects' && isClientProfile && (
            <div className="space-y-4 animate-fade-in max-h-96 overflow-y-auto">
                <h3 className="text-2xl font-bold text-dark dark:text-dark-text mb-3">{t.projectsPostedBy} {profile.name}</h3>
                {postedProjects.length > 0 ? (
                    postedProjects.map(p => (
                        <div key={p.id} onClick={() => onViewProject(p)} className="flex items-center justify-between p-3 hover:bg-light dark:hover:bg-dark rounded-lg cursor-pointer">
                            <div className="flex items-center space-x-4">
                                <BriefcaseIcon className="w-8 h-8 text-primary"/>
                                <div>
                                    <p className="font-bold text-dark dark:text-dark-text">{p.title}</p>
                                    <p className="text-sm text-gray-500 dark:text-dark-subtle">{p.tags.join(', ')}</p>
                                </div>
                            </div>
                            <span className="font-semibold text-primary">{new Intl.NumberFormat('en-US', { style: 'currency', currency: p.currency, maximumFractionDigits: 0 }).format(p.budget)}</span>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 dark:text-dark-subtle">No projects posted yet.</p>
                )}
            </div>
        )}
        
        {activeTab === 'followers' && (
            <div className="space-y-2 animate-fade-in max-h-96 overflow-y-auto">
                {followers.map(p => <ProfileListItem key={p.id} profile={p} currentUser={currentUser} isFollowing={followingIds.has(p.id)} onFollowToggle={onFollowToggle} t={t} />)}
            </div>
        )}

        {activeTab === 'following' && (
            <div className="space-y-2 animate-fade-in max-h-96 overflow-y-auto">
                {following.map(p => <ProfileListItem key={p.id} profile={p} currentUser={currentUser} isFollowing={followingIds.has(p.id)} onFollowToggle={onFollowToggle} t={t} />)}
            </div>
        )}

      </div>
    </div>
  );
};
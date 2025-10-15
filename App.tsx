

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { SidebarNav } from './components/SidebarNav';
import { ProjectCard } from './components/ProjectCard';
import { CreateProfileForm } from './components/CreateProfileForm';
import { PostProjectForm } from './components/PostProjectForm';
import { ChatView } from './components/ChatView';
import { Settings } from './components/Settings';
import { Footer } from './components/Footer';
import { ProfileDetail } from './components/ProfileDetail';
import { ProjectDetail } from './components/ProjectDetail';
import { LoginModal } from './components/LoginModal';
import { PeopleView } from './components/PeopleView';
import { LandingPage } from './components/LandingPage';
import { AIProjectPlanner } from './components/AIProjectPlanner';
import { AboutUs } from './components/AboutUs';
import { ContactUs } from './components/ContactUs';
import { EditProfileForm } from './components/EditProfileForm';
import { Reels } from './components/Reels';
import { AdminDashboard } from './components/AdminDashboard';
import { PROFILES, PROJECTS, TRANSLATIONS, CONVERSATIONS } from './constants';
import { Profile, Project, View, Translation, User, Conversation, Message, ProjectPlan, Comment, Language } from './types';
import { translateText } from './services/geminiService';
import { MagnifyingGlassIcon } from './components/Icons';

function App() {
  const [profiles, setProfiles] = useState<Profile[]>(PROFILES);
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [followingIds, setFollowingIds] = useState<Set<number>>(new Set([2, 4]));
  const [generatedPlan, setGeneratedPlan] = useState<ProjectPlan | null>(null);
  const [peopleSearchTerm, setPeopleSearchTerm] = useState('');
  const [projectSearchTerm, setProjectSearchTerm] = useState('');
  const [activityFeed, setActivityFeed] = useState<(Profile | Project)[]>([]);
  
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [isScrolled, setIsScrolled] = useState(false);
  const t: Translation = TRANSLATIONS[language];

  const unreadMessages = useMemo(() => {
    if (!currentUser) return 0;
    return conversations.filter(c => c.participantIds.includes(currentUser.id)).reduce((acc, c) => acc + c.messages.length, 0);
  }, [conversations, currentUser]);

  useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentUser) {
        const allItems = [...profiles.filter(p => p.role === 'professional'), ...projects];
        allItems.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setActivityFeed(allItems);
    }
  }, [profiles, projects, currentUser]);


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const filteredProfiles = useMemo(() => {
    const term = peopleSearchTerm.toLowerCase();
    const professionals = profiles.filter(p => p.role === 'professional');
    if (!term) return professionals;
    return professionals.filter(p => 
      p.name.toLowerCase().includes(term) ||
      p.title.toLowerCase().includes(term) ||
      p.country.toLowerCase().includes(term) ||
      p.skills.some(s => s.toLowerCase().includes(term))
    );
  }, [profiles, peopleSearchTerm]);

  const filteredProjects = useMemo(() => {
    const term = projectSearchTerm.toLowerCase();
    if (!term) return projects;
    return projects.filter(p => 
      p.title.toLowerCase().includes(term) ||
      p.clientName.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.tags.some(tag => tag.toLowerCase().includes(term))
    );
  }, [projects, projectSearchTerm]);
  
  const reelsContent = useMemo(() => {
    const allItems: (Profile | Project)[] = [...profiles, ...projects];
    return allItems
        .filter(item => !!item.videoUrl)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [profiles, projects]);


  const handleLogin = (email: string, password?: string, isAdminAttempt: boolean = false) => {
    if (isAdminAttempt) {
      if (email === 'otwizerimana413@gmail.com' && password === 'olivier@123') {
        const adminProfile = profiles.find(p => p.email === email && p.isAdmin);
        if (adminProfile) {
          setIsAdminUser(true);
          setCurrentUser({
            id: adminProfile.id,
            name: adminProfile.name,
            email: adminProfile.email,
            imageUrl: adminProfile.imageUrl,
            role: adminProfile.role,
            isAdmin: adminProfile.isAdmin
          });
          setShowLoginModal(false);
          setCurrentView('admin-dashboard');
        } else {
          alert('Admin profile data not found.');
        }
      } else {
        alert('Invalid admin credentials.');
      }
      return;
    }

    const userProfile = profiles.find(p => p.email === email);
    if (userProfile) {
      if (userProfile.isAdmin) {
          alert('Admin accounts must use the admin login.');
          return;
      }

      setCurrentUser({
        id: userProfile.id,
        name: userProfile.name,
        email: userProfile.email,
        imageUrl: userProfile.imageUrl,
        role: userProfile.role,
      });
      setFollowingIds(new Set(userProfile.followingIds));
      setShowLoginModal(false);
      setCurrentView('dashboard');
    } else {
      alert('User not found!');
    }
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdminUser(false);
    setCurrentView('dashboard');
    setSelectedConversationId(null);
    setFollowingIds(new Set());
  };

  const handleInitiateChat = (profileId: number) => {
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }
    let conversation = conversations.find(c => 
      c.participantIds.includes(currentUser.id) && c.participantIds.includes(profileId)
    );

    if (conversation) {
      setSelectedConversationId(conversation.id);
    } else {
      const newConversation: Conversation = {
        id: Date.now(),
        participantIds: [currentUser.id, profileId],
        messages: [],
      };
      setConversations([...conversations, newConversation]);
      setSelectedConversationId(newConversation.id);
    }
    
    setCurrentView('chat');
  };

  const handleSendMessage = (conversationId: number, text: string) => {
    if (!currentUser) return;

    const newMessage: Message = {
      id: Date.now(),
      senderId: currentUser.id,
      text,
      timestamp: new Date().toISOString(),
    };

    const updatedConversations = conversations.map(c => {
      if (c.id === conversationId) {
        // Fix: Correctly spread the existing messages from `c.messages` when adding a new message.
        return { ...c, messages: [...c.messages, newMessage] };
      }
      return c;
    });

    setConversations(updatedConversations);
  };


  const handleFollowToggle = (profileIdToToggle: number) => {
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }
    const currentUserId = currentUser.id;
    const newFollowingIdsSet = new Set(followingIds);
    const isCurrentlyFollowing = newFollowingIdsSet.has(profileIdToToggle);
    if (isCurrentlyFollowing) {
        newFollowingIdsSet.delete(profileIdToToggle);
    } else {
        newFollowingIdsSet.add(profileIdToToggle);
    }
    setFollowingIds(newFollowingIdsSet);
    setProfiles(prevProfiles => {
        return prevProfiles.map(p => {
            if (p.id === profileIdToToggle) {
                const newFollowerIds = isCurrentlyFollowing
                    ? p.followerIds.filter(id => id !== currentUserId)
                    : [...p.followerIds, currentUserId];
                return { ...p, followerIds: newFollowerIds, followers: newFollowerIds.length };
            }
            if (p.id === currentUserId) {
                const newFollowingIds = isCurrentlyFollowing
                    ? p.followingIds.filter(id => id !== profileIdToToggle)
                    : [...p.followingIds, profileIdToToggle];
                return { ...p, followingIds: newFollowingIds, following: newFollowingIds.length };
            }
            return p;
        });
    });
    if (!isCurrentlyFollowing) {
        const existingConversation = conversations.find(c => 
            c.participantIds.includes(currentUserId) && c.participantIds.includes(profileIdToToggle)
        );

        if (!existingConversation) {
            const newConversation: Conversation = {
                id: Date.now(),
                participantIds: [currentUserId, profileIdToToggle],
                messages: [{
                    id: Date.now() + 1,
                    senderId: profileIdToToggle,
                    text: t.autoChatWelcomeMessage,
                    timestamp: new Date().toISOString(),
                }],
            };
            setConversations(prev => [...prev, newConversation]);
        }
    }
  };

  const handleToggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  
  const handleProfileCreate = (newProfileData: Omit<Profile, 'id' | 'followers' | 'following' | 'verified' | 'followerIds' | 'followingIds' | 'createdAt'>) => {
    const profileWithId: Profile = { 
        ...newProfileData, 
        id: Date.now(), 
        followers: 0, 
        following: 0, 
        verified: false, 
        followerIds: [], 
        followingIds: [],
        createdAt: new Date().toISOString()
    };
    setProfiles([profileWithId, ...profiles]);
    setCurrentUser({
      id: profileWithId.id,
      name: profileWithId.name,
      email: profileWithId.email,
      imageUrl: profileWithId.imageUrl,
      role: profileWithId.role,
    });
    setFollowingIds(new Set());
    setCurrentView('dashboard');
  };

  const handleProfileUpdate = (updatedProfile: Profile) => {
    setProfiles(profiles.map(p => p.id === updatedProfile.id ? updatedProfile : p));
    if (currentUser && currentUser.id === updatedProfile.id) {
        setCurrentUser({
            ...currentUser,
            name: updatedProfile.name,
            imageUrl: updatedProfile.imageUrl,
            email: updatedProfile.email,
            role: updatedProfile.role,
        });
    }
    setSelectedProfile(updatedProfile); // Show the updated profile
    setCurrentView('my-profile'); // Or wherever you want to navigate after update
  };


  const handleProjectCreate = (newProject: Omit<Project, 'id' | 'comments' | 'authorId' | 'createdAt'>) => {
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }
    const projectWithComments: Project = { 
        ...newProject, 
        id: Date.now(), 
        authorId: currentUser.id, 
        comments: [],
        createdAt: new Date().toISOString()
    };
    setProjects([projectWithComments, ...projects]);
    setCurrentView('dashboard');
  };

  const handlePlanGenerated = (plan: ProjectPlan) => {
    setGeneratedPlan(plan);
    setCurrentView('post-project');
  };

  const handlePostComment = (projectId: number, text: string) => {
    if (!currentUser) {
        setShowLoginModal(true);
        return;
    }
    const newComment: Comment = {
        id: Date.now(),
        authorId: currentUser.id,
        text,
        timestamp: new Date().toISOString(),
    };
    const updatedProjects = projects.map(p => {
        if (p.id === projectId) {
            return { ...p, comments: [...p.comments, newComment] };
        }
        return p;
    });
    setProjects(updatedProjects);
  };
  
  const handleTranslateComment = async (projectId: number, commentId: number) => {
    const project = projects.find(p => p.id === projectId);
    const comment = project?.comments.find(c => c.id === commentId);

    if (!comment || comment.translatedText) return;

    const translated = await translateText(comment.text, language);
    
    const updatedProjects = projects.map(p => {
        if (p.id === projectId) {
            return {
                ...p,
                comments: p.comments.map(c => {
                    if (c.id === commentId) {
                        return { ...c, translatedText: translated };
                    }
                    return c;
                })
            };
        }
        return p;
    });
    setProjects(updatedProjects);
  };
  
  const handleVerifyUser = (userId: number) => {
    setProfiles(profiles.map(p => p.id === userId ? { ...p, verified: true } : p));
  };

  const handleDeleteProject = (projectId: number) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };

  const handleDeleteProfile = (profileId: number) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone and will remove all their associated data.')) {
        setProfiles(prev => prev.filter(p => p.id !== profileId));
        setProjects(prev => prev.filter(p => p.authorId !== profileId));
        setConversations(prev => prev.filter(c => !c.participantIds.includes(profileId)));
    }
  };


  const handleNavigate = (view: View) => {
      setSelectedProfile(null);
      setSelectedProject(null);
      setCurrentView(view);
  };
  
  const renderActivityFeedDashboard = () => {
    const featuredProfiles = profiles
      .filter(p => p.role === 'professional' && p.verified)
      .sort((a, b) => b.followers - a.followers)
      .slice(0, 4);

    const latestProjects = [...projects]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3);
      
    return (
        <div className="space-y-12 animate-fade-in">
          {/* Featured Professionals */}
          <div>
            <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-6">{t.featuredProfessionals}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProfiles.map(profile => (
                <PeopleView.ProfileCard
                  key={`featured-${profile.id}`}
                  profile={profile}
                  t={t}
                  currentUser={currentUser}
                  onViewProfile={(p) => { setSelectedProfile(p); setCurrentView('people'); }}
                  onSendMessage={handleInitiateChat}
                  onFollowToggle={handleFollowToggle}
                  followingIds={followingIds}
                />
              ))}
            </div>
          </div>
          
           {/* Latest Projects */}
          <div>
            <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-6">{t.latestProjects}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestProjects.map((project, index) => (
                <div key={project.id} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <ProjectCard project={project} t={t} onViewProject={(p) => { setSelectedProject(p); setCurrentView('projects'); }} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-3xl font-bold text-dark dark:text-dark-text mb-6">{t.recentActivity}</h2>
            <div className="space-y-8">
              {activityFeed.length > 0 ? activityFeed.slice(0, 5).map(item => {
                if ('skills' in item) {
                  const profile = item as Profile;
                  return (
                    <div key={`feed-profile-${profile.id}`} className="p-4 rounded-lg bg-light-card dark:bg-dark-card shadow-md">
                      <p className="text-sm text-gray-500 dark:text-dark-subtle mb-2">{t.newProfessionalJoined}</p>
                      <PeopleView.ProfileCard
                        profile={profile}
                        t={t}
                        currentUser={currentUser}
                        onViewProfile={(p) => { setSelectedProfile(p); setCurrentView('people'); }}
                        onSendMessage={handleInitiateChat}
                        onFollowToggle={handleFollowToggle}
                        followingIds={followingIds}
                      />
                    </div>
                  );
                } else {
                  const project = item as Project;
                  return (
                    <div key={`feed-project-${project.id}`} className="p-4 rounded-lg bg-light-card dark:bg-dark-card shadow-md">
                      <p className="text-sm text-gray-500 dark:text-dark-subtle mb-2">{t.newProjectPosted}</p>
                      <ProjectCard project={project} t={t} onViewProject={(p) => { setSelectedProject(p); setCurrentView('projects'); }} />
                    </div>
                  );
                }
              }) : (
                <p className="text-center text-gray-500 dark:text-dark-subtle py-10">{t.noResultsFound}</p>
              )}
            </div>
          </div>
        </div>
    )
  };

  const renderContent = () => {
    const userProfile = profiles.find(p => p.id === currentUser?.id);
    const isClient = currentUser?.role === 'client';

    if (selectedProfile && currentView !== 'my-profile' && currentView !== 'edit-profile') {
      return <ProfileDetail 
        profile={selectedProfile}
        t={t}
        allProfiles={profiles}
        allProjects={projects}
        onBack={() => setSelectedProfile(null)} 
        onInitiateChat={() => handleInitiateChat(selectedProfile.id)}
        currentUser={currentUser}
        followingIds={followingIds}
        onFollowToggle={handleFollowToggle}
        onEditProfile={() => setCurrentView('edit-profile')}
        onViewProject={(p) => { setSelectedProject(p); setCurrentView('projects'); }}
      />;
    }
    if (selectedProject) {
        return <ProjectDetail 
            project={selectedProject} 
            t={t} 
            profiles={profiles}
            currentUser={currentUser}
            onBack={() => setSelectedProject(null)} 
            onInitiateChat={() => handleInitiateChat(selectedProject.authorId)}
            onPostComment={(text) => handlePostComment(selectedProject.id, text)}
            onTranslateComment={(commentId) => handleTranslateComment(selectedProject.id, commentId)}
            onFollowToggle={handleFollowToggle}
            followingIds={followingIds}
            onViewProfile={(p) => { setSelectedProfile(p); setCurrentView('people'); }}
        />;
    }
    if (currentView === 'my-profile' && userProfile) {
        return <ProfileDetail
          profile={userProfile}
          t={t}
          allProfiles={profiles}
          allProjects={projects}
          onBack={() => setCurrentView('dashboard')}
          onInitiateChat={() => {}} // Cannot chat with yourself
          currentUser={currentUser}
          followingIds={followingIds}
          onFollowToggle={handleFollowToggle}
          onEditProfile={() => setCurrentView('edit-profile')}
          onViewProject={(p) => { setSelectedProject(p); setCurrentView('projects'); }}
        />
    }
     if (currentView === 'edit-profile' && userProfile) {
        return <EditProfileForm
          t={t}
          profile={userProfile}
          onProfileUpdate={handleProfileUpdate}
          onCancel={() => setCurrentView('my-profile')}
        />
    }

    switch (currentView) {
      case 'dashboard':
        return renderActivityFeedDashboard();
      case 'admin-dashboard':
        if (!isAdminUser) return null;
        return <AdminDashboard 
            t={t}
            profiles={profiles.filter(p => !p.isAdmin)}
            projects={projects}
            onVerifyUser={handleVerifyUser}
            onDeleteProject={handleDeleteProject}
            onDeleteProfile={handleDeleteProfile}
        />;
      case 'people':
        return <PeopleView 
          profiles={filteredProfiles}
          t={t}
          onViewProfile={setSelectedProfile}
          onFollowToggle={handleFollowToggle}
          onSendMessage={handleInitiateChat}
          followingIds={followingIds}
          currentUser={currentUser}
          searchTerm={peopleSearchTerm}
          onSearchTermChange={setPeopleSearchTerm}
        />;
      case 'projects':
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-dark dark:text-dark-text">{isClient ? t.projects : t.findWork}</h2>
             <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder={t.searchProjectsPlaceholder}
                    value={projectSearchTerm}
                    onChange={(e) => setProjectSearchTerm(e.target.value)}
                    className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary pl-10 py-3"
                />
            </div>
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <div key={project.id} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <ProjectCard project={project} t={t} onViewProject={setSelectedProject} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-dark-subtle py-10">{t.noResultsFound}</p>
            )}
          </div>
        );
      case 'post-project':
        return <PostProjectForm t={t} onProjectCreate={handleProjectCreate} initialData={generatedPlan} clearInitialData={() => setGeneratedPlan(null)} currentUser={currentUser}/>;
      case 'chat':
        if (!currentUser) return null;
        return <ChatView 
          t={t} 
          currentUser={currentUser}
          conversations={conversations.filter(c => c.participantIds.includes(currentUser!.id))}
          allProfiles={profiles}
          selectedConversationId={selectedConversationId}
          onSelectConversation={setSelectedConversationId}
          onSendMessage={handleSendMessage}
        />;
      case 'settings':
        return <Settings 
          t={t} 
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
          onLogout={handleLogout}
          setCurrentView={handleNavigate}
          language={language}
          onLanguageChange={setLanguage}
        />;
      case 'ai-project-planner':
        return <AIProjectPlanner t={t} onPlanGenerated={handlePlanGenerated} />;
      case 'about-us':
        return <AboutUs t={t} onNavigate={handleNavigate}/>;
      case 'contact-us':
        return <ContactUs t={t} />;
      case 'reels':
        return <Reels 
            t={t} 
            content={reelsContent} 
            onViewProfile={(p) => { setSelectedProfile(p); setCurrentView('people'); }}
            onViewProject={(p) => { setSelectedProject(p); setCurrentView('projects'); }}
        />;
      case 'signup':
        return <div className="flex justify-center py-8"><CreateProfileForm t={t} onProfileCreate={handleProfileCreate} /></div>;
      default:
        return renderActivityFeedDashboard();
    }
  };

  const MainContent = () => {
     if (!currentUser) {
        if (currentView === 'signup') {
            return renderContent();
        }
         return (
            <LandingPage 
                t={t} 
                onLoginClick={() => setShowLoginModal(true)} 
                onSignUpClick={() => setCurrentView('signup')}
            />
         );
     }

     if (isAdminUser) {
        return renderContent();
     }
     
     if (currentView === 'about-us' || currentView === 'contact-us') {
        return renderContent();
     }

     return (
        <div className="flex flex-col lg:block">
            <aside className="w-full lg:w-80">
              <SidebarNav 
                currentView={currentView} 
                setCurrentView={handleNavigate}
                t={t} 
                currentUser={currentUser} 
                onLogout={handleLogout}
                stats={{
                  activeProjects: projects.filter(p => p.authorId === currentUser.id).length,
                  unreadMessages: unreadMessages,
                  followers: profiles.find(p => p.id === currentUser?.id)?.followers || 0
                }}
              />
            </aside>
            <div className="flex-1 min-w-0 mt-8 lg:mt-0 lg:ml-80 lg:pl-8">
              {renderContent()}
            </div>
        </div>
     );
  };

  return (
    <div className="bg-light dark:bg-dark min-h-screen font-sans text-gray-800 dark:text-dark-text">
       {showLoginModal && <LoginModal t={t} onClose={() => setShowLoginModal(false)} onLogin={handleLogin} onNavigateToSignUp={() => { setShowLoginModal(false); setCurrentView('signup'); }} />}
      <Header t={t} onToggleTheme={handleToggleTheme} isDarkMode={isDarkMode} isScrolled={isScrolled} currentUser={currentUser} onLoginClick={() => setShowLoginModal(true)} onLogout={handleLogout} onNavigate={handleNavigate} language={language} onLanguageChange={setLanguage} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MainContent />
      </main>
      <Footer t={t} onNavigate={handleNavigate} currentUser={currentUser} />
    </div>
  );
}

export default App;
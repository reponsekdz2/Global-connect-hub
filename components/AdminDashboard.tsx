
import React from 'react';
import { Translation, Profile, Project } from '../types';
import { UsersIcon, BriefcaseIcon, ShieldCheckIcon, TrashIcon, CheckCircleIcon } from './Icons';

interface AdminDashboardProps {
  t: Translation;
  profiles: Profile[];
  projects: Project[];
  onVerifyUser: (userId: number) => void;
  onDeleteProject: (projectId: number) => void;
  onDeleteProfile: (profileId: number) => void;
}

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-light dark:bg-dark p-6 rounded-xl shadow-md flex items-center space-x-4">
        <div className="bg-primary/10 text-primary p-4 rounded-full">{icon}</div>
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-dark-subtle">{title}</p>
            <p className="text-3xl font-bold text-dark dark:text-dark-text">{value}</p>
        </div>
    </div>
);


export const AdminDashboard: React.FC<AdminDashboardProps> = ({ t, profiles, projects, onVerifyUser, onDeleteProject, onDeleteProfile }) => {
    return (
        <div className="space-y-12 animate-fade-in">
            <h1 className="text-4xl font-bold text-dark dark:text-dark-text">{t.adminDashboard}</h1>

            {/* Site Stats */}
            <section>
                <h2 className="text-2xl font-bold text-dark dark:text-dark-text mb-4">{t.siteStats}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <StatCard title={t.totalUsers} value={profiles.length} icon={<UsersIcon className="w-8 h-8"/>} />
                    <StatCard title={t.totalProjects} value={projects.length} icon={<BriefcaseIcon className="w-8 h-8"/>} />
                </div>
            </section>
            
            {/* User Management */}
            <section>
                <h2 className="text-2xl font-bold text-dark dark:text-dark-text mb-4">{t.manageUsers}</h2>
                <div className="bg-light-card dark:bg-dark-card rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-light dark:bg-dark">
                                <tr>
                                    <th className="p-4 font-semibold">Name</th>
                                    <th className="p-4 font-semibold">Email</th>
                                    <th className="p-4 font-semibold">Role</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {profiles.map(profile => (
                                    <tr key={profile.id}>
                                        <td className="p-4 flex items-center space-x-3">
                                            <img src={profile.imageUrl} alt={profile.name} className="w-10 h-10 rounded-full"/>
                                            <span>{profile.name}</span>
                                        </td>
                                        <td className="p-4">{profile.email}</td>
                                        <td className="p-4 capitalize">{profile.role}</td>
                                        <td className="p-4">
                                            {profile.verified ? (
                                                <span className="flex items-center text-green-500 text-sm"><CheckCircleIcon className="w-5 h-5 mr-1"/>{t.userVerified}</span>
                                            ) : (
                                                <span className="text-yellow-500 text-sm">Pending</span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center justify-center space-x-2">
                                                {!profile.verified && profile.role === 'professional' && (
                                                    <button onClick={() => onVerifyUser(profile.id)} className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors flex items-center">
                                                        <ShieldCheckIcon className="w-4 h-4 mr-1"/>{t.verifyUser}
                                                    </button>
                                                )}
                                                <button onClick={() => onDeleteProfile(profile.id)} className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors flex items-center">
                                                    <TrashIcon className="w-4 h-4 mr-1"/>{t.deleteUser}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            
            {/* Project Management */}
            <section>
                 <h2 className="text-2xl font-bold text-dark dark:text-dark-text mb-4">{t.manageProjects}</h2>
                 <div className="bg-light-card dark:bg-dark-card rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-light dark:bg-dark">
                                <tr>
                                    <th className="p-4 font-semibold">Project Title</th>
                                    <th className="p-4 font-semibold">Client</th>
                                    <th className="p-4 font-semibold">Budget</th>
                                    <th className="p-4 font-semibold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                               {projects.map(project => (
                                    <tr key={project.id}>
                                       <td className="p-4">{project.title}</td>
                                       <td className="p-4">{project.clientName}</td>
                                       <td className="p-4">{new Intl.NumberFormat('en-US', { style: 'currency', currency: project.currency }).format(project.budget)}</td>
                                       <td className="p-4 text-center">
                                            <button onClick={() => onDeleteProject(project.id)} className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors flex items-center mx-auto">
                                                <TrashIcon className="w-4 h-4 mr-1"/>{t.deleteProject}
                                            </button>
                                       </td>
                                    </tr>
                               ))}
                            </tbody>
                        </table>
                    </div>
                 </div>
            </section>
        </div>
    );
};

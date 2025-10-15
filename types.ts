// Fix: Defined and exported all necessary types for the application.

export interface Comment {
    id: number;
    authorId: number;
    text: string;
    timestamp: string;
    translatedText?: string;
}

export interface Review {
    reviewerId: number;
    rating: number; // out of 5
    text: string;
    timestamp: string;
}

export interface Project {
    id: number;
    authorId: number;
    title: string;
    clientName: string;
    budget: number;
    currency: 'USD' | 'RWF';
    tags: string[];
    description: string;
    imageUrl?: string;
    videoUrl?: string;
    comments: Comment[];
    createdAt: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    imageUrl: string;
    role: 'professional' | 'client';
    isAdmin?: boolean;
}

export interface Profile extends User {
    title: string;
    companyName?: string;
    country: string;
    bio: string;
    skills: string[];
    hourlyRate: number;
    currency: 'USD' | 'RWF';
    verified: boolean;
    followers: number;
    following: number;
    followerIds: number[];
    followingIds: number[];
    createdAt: string;
    videoUrl?: string;
    reviews?: Review[];
}

export interface Message {
    id: number;
    senderId: number;
    text: string;
    timestamp: string;
}

export interface Conversation {
    id: number;
    participantIds: number[];
    messages: Message[];
}

export type View =
    | 'dashboard'
    | 'people'
    | 'projects'
    | 'post-project'
    | 'chat'
    | 'settings'
    | 'ai-project-planner'
    | 'about-us'
    | 'contact-us'
    | 'signup'
    | 'my-profile'
    | 'edit-profile'
    | 'reels'
    | 'admin-dashboard';

export interface Translation {
    [key: string]: string;
}

export interface ProjectPlan {
    title: string;
    description:string;
    keyFeatures: string[];
    skills: string[];
    budget: {
        min: number;
        max: number;
        currency: 'USD' | 'RWF';
    };
    timeline: string;
    businessPlan: {
        targetAudience: string;
        monetization: string;
        marketing: string;
    };
}

export type Language = 'en' | 'fr' | 'rw';
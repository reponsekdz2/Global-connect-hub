import React, { useState } from 'react';
import { Translation } from '../types';
import { EnvelopeIcon, PhoneIcon, BuildingOfficeIcon, TwitterIcon, FacebookIcon, InstagramIcon, GitHubIcon } from './Icons';

interface ContactUsProps {
  t: Translation;
}

const InfoLine: React.FC<{ icon: React.ReactNode; text: string; link?: string }> = ({ icon, text, link }) => (
    <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
        <div className="bg-primary/10 text-primary p-3 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
            {icon}
        </div>
        <span className="text-gray-700 dark:text-dark-subtle group-hover:text-primary dark:group-hover:text-secondary transition-colors">{text}</span>
    </a>
);


export const ContactUs: React.FC<ContactUsProps> = ({ t }) => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, subject, message } = formState;
        const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
        const mailtoLink = `mailto:${t.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        window.location.href = mailtoLink;
    };

    return (
        <div className="animate-fade-in">
             <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-dark dark:text-dark-text mb-4">{t.contactUsTitle}</h1>
                <p className="text-lg text-gray-600 dark:text-dark-subtle max-w-3xl mx-auto">{t.contactUsSubtitle}</p>
            </div>
            
            <div className="bg-light-card dark:bg-dark-card rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Contact Info */}
                    <div className="p-8 bg-light dark:bg-dark order-last md:order-first">
                        <h2 className="text-2xl font-bold text-dark dark:text-dark-text mb-6">{t.contactInfo}</h2>
                        <div className="space-y-6">
                            <InfoLine icon={<BuildingOfficeIcon className="w-6 h-6"/>} text={t.contactAddress} />
                            <InfoLine icon={<PhoneIcon className="w-6 h-6"/>} text={t.contactPhone} link={`tel:${t.contactPhone}`} />
                            <InfoLine icon={<EnvelopeIcon className="w-6 h-6"/>} text={t.contactEmail} link={`mailto:${t.contactEmail}`} />
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                             <h3 className="text-lg font-semibold text-dark dark:text-dark-text uppercase tracking-wider mb-4">{t.followUs}</h3>
                             <div className="flex space-x-4">
                                <a href="https://x.com/Olivier131942" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-secondary transition-colors duration-200">
                                    <TwitterIcon className="w-6 h-6" />
                                </a>
                                <a href="https://www.facebook.com/profile.php?id=100086594402875" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-secondary transition-colors duration-200">
                                    <FacebookIcon className="w-6 h-6" />
                                </a>
                                <a href="https://www.instagram.com/olivier202581/" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-secondary transition-colors duration-200">
                                    <InstagramIcon className="w-6 h-6" />
                                </a>
                                <a href="https://github.com/otwizerimana413-olivier" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-secondary transition-colors duration-200">
                                    <GitHubIcon className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="p-8">
                        <h2 className="text-2xl font-bold text-dark dark:text-dark-text mb-6">{t.getInTouch}</h2>
                         <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.contactFormName}</label>
                                <input id="name" name="name" type="text" value={formState.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.email}</label>
                                <input id="email" name="email" type="email" value={formState.email} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                            </div>
                             <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.contactFormSubject}</label>
                                <input id="subject" name="subject" type="text" value={formState.subject} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary" />
                            </div>
                            <div>
                               <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-dark-subtle">{t.contactFormMessage}</label>
                               <textarea id="message" name="message" rows={5} value={formState.message} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-hover transform hover:scale-105">
                                    {t.sendMessageButton}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="my-16">
                <h2 className="text-3xl font-bold text-center text-dark dark:text-dark-text mb-8">{t.ourLocation}</h2>
                <div className="rounded-xl overflow-hidden shadow-lg border-4 border-light-card dark:border-dark-card">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63800.16545163583!2d30.45781698748954!3d-2.262512999516662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19c497463a655555%3A0xa2a2d482a8e8e6b3!2sRurenge%2C%20Rwanda!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Map of Rurenge, Rwanda"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

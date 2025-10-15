import React, { useState, useEffect, useRef } from 'react';
import { Translation, User, Conversation, Profile, Message } from '../types';
import { ChatIcon, PaperAirplaneIcon } from './Icons';

interface ChatViewProps {
  t: Translation;
  currentUser: User;
  conversations: Conversation[];
  allProfiles: Profile[];
  selectedConversationId: number | null;
  onSelectConversation: (id: number) => void;
  onSendMessage: (conversationId: number, text: string) => void;
}

const ConversationList: React.FC<{
    conversations: Conversation[],
    allProfiles: Profile[],
    currentUser: User,
    selectedConversationId: number | null,
    onSelectConversation: (id: number) => void,
    t: Translation,
}> = ({ conversations, allProfiles, currentUser, selectedConversationId, onSelectConversation, t }) => {

  const getParticipant = (c: Conversation) => {
    const participantId = c.participantIds.find(id => id !== currentUser.id);
    return allProfiles.find(p => p.id === participantId);
  };

  return (
    <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-dark dark:text-dark-text">{t.chat}</h2>
      </div>
      <ul className="overflow-y-auto flex-1">
        {conversations.map(c => {
          const participant = getParticipant(c);
          if (!participant) return null;
          const lastMessage = c.messages[c.messages.length - 1];
          return (
            <li key={c.id}>
              <button 
                onClick={() => onSelectConversation(c.id)}
                className={`w-full text-left p-4 flex items-center space-x-4 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${selectedConversationId === c.id ? 'bg-primary/10 dark:bg-primary/20' : ''}`}
              >
                <img src={participant.imageUrl} alt={participant.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1 overflow-hidden">
                  <h3 className="font-semibold text-dark dark:text-dark-text">{participant.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-dark-subtle truncate">{lastMessage?.text || 'No messages yet'}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const MessagePanel: React.FC<{
    conversation: Conversation | undefined,
    currentUser: User,
    allProfiles: Profile[],
    t: Translation,
    onSendMessage: (conversationId: number, text: string) => void;
}> = ({ conversation, currentUser, allProfiles, t, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation?.messages]);

  if (!conversation) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <ChatIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
        <h3 className="text-xl font-semibold text-dark dark:text-dark-text">{t.selectAConversation}</h3>
        <p className="text-gray-500 dark:text-dark-subtle mt-2 max-w-sm">{t.startAConversationPrompt}</p>
      </div>
    );
  }

  const getParticipant = (id: number) => allProfiles.find(p => p.id === id);
  const otherParticipant = getParticipant(conversation.participantIds.find(id => id !== currentUser.id)!);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(conversation.id, newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center space-x-3">
        <img src={otherParticipant?.imageUrl} alt={otherParticipant?.name} className="w-10 h-10 rounded-full object-cover" />
        <h2 className="text-lg font-bold text-dark dark:text-dark-text">{otherParticipant?.name}</h2>
      </div>
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {conversation.messages.map(msg => {
          const isCurrentUser = msg.senderId === currentUser.id;
          const sender = getParticipant(msg.senderId);
          return (
            <div key={msg.id} className={`flex items-end gap-3 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
              {!isCurrentUser && <img src={sender?.imageUrl} alt={sender?.name} className="w-8 h-8 rounded-full object-cover"/>}
              <div className={`max-w-md p-3 rounded-2xl ${isCurrentUser ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 text-dark dark:text-dark-text rounded-bl-none'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <form onSubmit={handleSubmit} className="flex items-center space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={t.typeAMessage}
            className="flex-1 block w-full rounded-full py-2 px-4 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-dark-text shadow-sm focus:border-primary focus:ring-primary"
          />
          <button type="submit" className="bg-primary text-white rounded-full p-3 hover:bg-primary-hover transition-colors">
            <PaperAirplaneIcon className="w-5 h-5"/>
          </button>
        </form>
      </div>
    </div>
  );
};


export const ChatView: React.FC<ChatViewProps> = (props) => {
  const selectedConversation = props.conversations.find(c => c.id === props.selectedConversationId);

  return (
    <div className="w-full bg-light-card dark:bg-dark-card rounded-xl shadow-lg flex h-[75vh] animate-fade-in overflow-hidden">
      <ConversationList {...props} />
      <MessagePanel 
        conversation={selectedConversation}
        currentUser={props.currentUser}
        allProfiles={props.allProfiles}
        t={props.t}
        onSendMessage={props.onSendMessage}
      />
    </div>
  );
};
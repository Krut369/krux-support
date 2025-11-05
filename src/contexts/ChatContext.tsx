'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Message, Conversation } from '@/types';
import { getMessages, getConversations, addMessage as saveMessage, addConversation, updateConversation as updateConv } from '@/lib/storage';

interface ChatContextType {
  conversations: Conversation[];
  messages: Message[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  sendMessage: (conversationId: string, content: string, senderId: string, senderName: string, isBot?: boolean, isInternal?: boolean) => void;
  createConversation: (customerId: string, customerName: string, customerPhone: string, category: Conversation['category']) => string;
  updateConversation: (id: string, updates: Partial<Conversation>) => void;
  getConversationMessages: (conversationId: string) => Message[];
  refreshData: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const refreshData = useCallback(() => {
    setConversations(getConversations());
    setMessages(getMessages());
  }, []);

  useEffect(() => {
    refreshData();
    
    const interval = setInterval(refreshData, 2000);
    return () => clearInterval(interval);
  }, [refreshData]);

  const sendMessage = useCallback((
    conversationId: string,
    content: string,
    senderId: string,
    senderName: string,
    isBot: boolean = false,
    isInternal: boolean = false
  ) => {
    const newMessage: Message = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      conversationId,
      senderId,
      senderName,
      content,
      timestamp: Date.now(),
      isBot,
      isInternal,
    };
    
    saveMessage(newMessage);
    refreshData();
  }, [refreshData]);

  const createConversation = useCallback((
    customerId: string,
    customerName: string,
    customerPhone: string,
    category: Conversation['category']
  ): string => {
    const newConversation: Conversation = {
      id: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      customerId,
      customerName,
      customerPhone,
      status: 'active',
      priority: 'medium',
      category,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    
    addConversation(newConversation);
    refreshData();
    return newConversation.id;
  }, [refreshData]);

  const updateConversation = useCallback((id: string, updates: Partial<Conversation>) => {
    updateConv(id, updates);
    refreshData();
  }, [refreshData]);

  const getConversationMessages = useCallback((conversationId: string): Message[] => {
    return messages.filter(m => m.conversationId === conversationId);
  }, [messages]);

  return (
    <ChatContext.Provider value={{
      conversations,
      messages,
      activeConversationId,
      setActiveConversationId,
      sendMessage,
      createConversation,
      updateConversation,
      getConversationMessages,
      refreshData,
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};


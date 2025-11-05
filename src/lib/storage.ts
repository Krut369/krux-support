import { Message, Conversation, LoanApplication, User } from '@/types';

const STORAGE_KEYS = {
  CONVERSATIONS: 'krux_conversations',
  MESSAGES: 'krux_messages',
  LOAN_APPLICATIONS: 'krux_loan_applications',
  CURRENT_USER: 'krux_current_user',
} as const;

const isBrowser = typeof window !== 'undefined';

export const getConversations = (): Conversation[] => {
  if (!isBrowser) return [];
  const stored = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
  return stored ? JSON.parse(stored) : [];
};

export const saveConversations = (conversations: Conversation[]): void => {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
};

export const addConversation = (conversation: Conversation): void => {
  const conversations = getConversations();
  conversations.push(conversation);
  saveConversations(conversations);
};

export const updateConversation = (id: string, updates: Partial<Conversation>): void => {
  const conversations = getConversations();
  const index = conversations.findIndex(c => c.id === id);
  if (index !== -1) {
    conversations[index] = { ...conversations[index], ...updates, updatedAt: Date.now() };
    saveConversations(conversations);
  }
};

export const getMessages = (conversationId?: string): Message[] => {
  if (!isBrowser) return [];
  const stored = localStorage.getItem(STORAGE_KEYS.MESSAGES);
  const allMessages: Message[] = stored ? JSON.parse(stored) : [];
  return conversationId
    ? allMessages.filter(m => m.conversationId === conversationId)
    : allMessages;
};

export const saveMessages = (messages: Message[]): void => {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
};

export const addMessage = (message: Message): void => {
  const messages = getMessages();
  messages.push(message);
  saveMessages(messages);
  
  const conversations = getConversations();
  const conversation = conversations.find(c => c.id === message.conversationId);
  if (conversation) {
    updateConversation(message.conversationId, {
      lastMessage: message.content,
      updatedAt: Date.now(),
    });
  }
};

export const getLoanApplications = (customerId?: string): LoanApplication[] => {
  if (!isBrowser) return [];
  const stored = localStorage.getItem(STORAGE_KEYS.LOAN_APPLICATIONS);
  const allApplications: LoanApplication[] = stored ? JSON.parse(stored) : [];
  return customerId
    ? allApplications.filter(app => app.customerId === customerId)
    : allApplications;
};

export const saveLoanApplications = (applications: LoanApplication[]): void => {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_KEYS.LOAN_APPLICATIONS, JSON.stringify(applications));
};

export const addLoanApplication = (application: LoanApplication): void => {
  const applications = getLoanApplications();
  applications.push(application);
  saveLoanApplications(applications);
};

export const getCurrentUser = (): User | null => {
  if (!isBrowser) return null;
  const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return stored ? JSON.parse(stored) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (!isBrowser) return;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

export const initializeSampleData = (): void => {
  if (!isBrowser) return;
  
  const existingApps = getLoanApplications();
  if (existingApps.length === 0) {
    const sampleApps: LoanApplication[] = [
      {
        id: 'APP001',
        customerId: 'cust1',
        type: 'business',
        status: 'under_review',
        amount: 5000000,
        appliedAt: Date.now() - 86400000 * 3, 
      },
      {
        id: 'APP002',
        customerId: 'cust2',
        type: 'personal',
        status: 'approved',
        amount: 200000,
        appliedAt: Date.now() - 86400000 * 7, 
      },
    ];
    saveLoanApplications(sampleApps);
  }
};


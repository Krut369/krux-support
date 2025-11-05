'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useChat } from '@/contexts/ChatContext';
import { getLoanApplications } from '@/lib/storage';
import {
  ArrowLeft,
  Send,
  User,
  Bot,
  MessageSquare,
  FileText,
  StickyNote,
  Zap,
  Search,
  Headphones,
} from 'lucide-react';
import { Conversation, Message, QUICK_REPLIES, LoanApplication } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const usernameSchema = z.object({
  username: z.string().min(1, 'Username is required'),
});

type UsernameFormData = z.infer<typeof usernameSchema>;

const messageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty').max(1000),
});

type MessageFormData = z.infer<typeof messageSchema>;

const noteSchema = z.object({
  note: z.string().min(1, 'Note cannot be empty').max(500),
});

type NoteFormData = z.infer<typeof noteSchema>;

export default function SupportDashboardPage() {
  const router = useRouter();
  const { user, loginAgent, logout } = useAuth();
  const { conversations, sendMessage, getConversationMessages, updateConversation, refreshData } = useChat();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [showCustomerInfo, setShowCustomerInfo] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'waiting' | 'resolved'>('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    register: registerUsername,
    handleSubmit: handleSubmitUsername,
    formState: { errors: usernameErrors },
  } = useForm<UsernameFormData>({
    resolver: zodResolver(usernameSchema),
    defaultValues: {
      username: '',
    },
  });

  const {
    register: registerMessage,
    handleSubmit: handleSubmitMessage,
    reset: resetMessage,
    clearErrors: clearMessageErrors,
    formState: { errors: messageErrors },
  } = useForm<MessageFormData>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      message: '',
    },
  });

  const {
    register: registerNote,
    handleSubmit: handleSubmitNote,
    reset: resetNote,
    clearErrors: clearNoteErrors,
  } = useForm<NoteFormData>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      note: '',
    },
  });

  useEffect(() => {
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [messages]);

  useEffect(() => {
    if (selectedConversation) {
      const interval = setInterval(() => {
        const msgs = getConversationMessages(selectedConversation.id);
        setMessages(msgs.filter(m => !m.isInternal));
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [selectedConversation, getConversationMessages]);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, 2000);
    
    return () => clearInterval(interval);
  }, [refreshData]);

  const onUsernameSubmit = (data: UsernameFormData) => {
    const success = loginAgent(data.username);
    if (!success) {
      alert('Invalid username. Please use amit.kumar or sneha.singh');
    }
  };

  const onMessageSubmit = (data: MessageFormData) => {
    if (!selectedConversation || !user) return;

    const messageContent = data.message.trim();
    if (!messageContent) return;

    sendMessage(selectedConversation.id, messageContent, user.id, user.name, false);
    
    resetMessage();
    clearMessageErrors();

    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    if (!selectedConversation.assignedAgent) {
      updateConversation(selectedConversation.id, {
        assignedAgent: user.name,
        status: 'active',
      });
    }
  };

  const onNoteSubmit = (data: NoteFormData) => {
    if (!selectedConversation || !user) return;

    const noteContent = data.note.trim();
    if (!noteContent) return;

    sendMessage(selectedConversation.id, noteContent, user.id, user.name, false, true);
    
    resetNote();
    clearNoteErrors();
  };

  const handleQuickReply = (content: string) => {
    if (!selectedConversation || !user) return;
    
    sendMessage(selectedConversation.id, content, user.id, user.name, false);
    setShowQuickReplies(false);

    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    if (!selectedConversation.assignedAgent) {
      updateConversation(selectedConversation.id, {
        assignedAgent: user.name,
        status: 'active',
      });
    }
  };

  const handleStatusChange = (status: Conversation['status']) => {
    if (!selectedConversation || !user) return;
    updateConversation(selectedConversation.id, { status });
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const filteredConversations = conversations
    .filter(conv => {
      if (statusFilter !== 'all' && conv.status !== statusFilter) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          conv.customerName.toLowerCase().includes(query) ||
          conv.customerPhone.includes(query) ||
          conv.lastMessage?.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 -rotate-3 shadow-lg">
              <Headphones className="w-8 h-8 text-white rotate-3" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Agent Portal 🎧</h1>
            <p className="text-gray-600 text-lg">
              Sign in to access your support dashboard
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl shadow-md p-8 border-2 border-purple-200">
            <form onSubmit={handleSubmitUsername(onUsernameSubmit)} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Username
                </label>
                <input
                  {...registerUsername('username')}
                  type="text"
                  placeholder="amit.kumar"
                  className="w-full px-4 py-3 border-2 border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition bg-white text-lg"
                />
                {usernameErrors.username && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{usernameErrors.username.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Sign In →
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-purple-300">
              <p className="text-sm text-purple-900 font-semibold mb-3">🧪 Testing? Use these accounts:</p>
              <div className="space-y-2">
                <p className="text-sm text-purple-800 bg-white/50 rounded-lg px-3 py-2">👤 amit.kumar</p>
                <p className="text-sm text-purple-800 bg-white/50 rounded-lg px-3 py-2">👤 sneha.singh</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => router.push('/')}
            className="w-full mt-6 text-gray-600 py-3 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {}
      <header className="bg-purple-600 text-white shadow-md border-b-4 border-purple-700">
        <div className="px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/')}
                className="hover:bg-purple-700 p-2 rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Headphones className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h1 className="text-lg font-bold">Support Dashboard</h1>
                  <p className="text-xs text-purple-100">Hey {user.name.split(' ')[0]}! 👋</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold">{filteredConversations.length} {filteredConversations.length === 1 ? 'Ticket' : 'Tickets'}</p>
                <p className="text-xs text-purple-100">
                  {filteredConversations.filter(c => c.status === 'active').length} active right now
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-purple-700 hover:bg-purple-800 rounded-lg text-sm font-semibold transition shadow-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {}
      <div className="flex-1 flex overflow-hidden">
        {}
        <div className="w-96 border-r bg-white flex flex-col">
          {}
          <div className="p-4 border-b space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStatusFilter('all')}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                  statusFilter === 'all'
                    ? 'bg-purple-100 text-purple-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('active')}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                  statusFilter === 'active'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setStatusFilter('waiting')}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                  statusFilter === 'waiting'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Waiting
              </button>
              <button
                onClick={() => setStatusFilter('resolved')}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                  statusFilter === 'resolved'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Resolved
              </button>
            </div>
          </div>

          {}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="font-medium mb-1">All quiet! 🎉</p>
                <p className="text-sm">No conversations to show right now</p>
              </div>
            ) : (
              filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full p-4 border-b hover:bg-gray-50 transition text-left ${
                    selectedConversation?.id === conv.id ? 'bg-purple-50 border-l-4 border-l-purple-600' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{conv.customerName}</h3>
                      <p className="text-xs text-gray-500">{conv.customerPhone}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          conv.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : conv.status === 'waiting'
                            ? 'bg-yellow-100 text-yellow-700'
                            : conv.status === 'resolved'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {conv.status}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          conv.priority === 'high'
                            ? 'bg-red-100 text-red-700'
                            : conv.priority === 'medium'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {conv.priority}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">{conv.lastMessage || 'No messages yet'}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="capitalize">{conv.category.replace('_', ' ')}</span>
                    <span>{new Date(conv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  {conv.assignedAgent && (
                    <div className="mt-2 text-xs text-purple-600 font-medium">
                      Assigned to: {conv.assignedAgent}
                    </div>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {}
        {selectedConversation ? (
          <div className="flex-1 flex flex-col">
            {}
            <div className="p-4 border-b bg-white flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900">{selectedConversation.customerName}</h2>
                <p className="text-sm text-gray-500">{selectedConversation.customerPhone}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowCustomerInfo(!showCustomerInfo)}
                  className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Info
                </button>
                <button
                  onClick={() => setShowQuickReplies(!showQuickReplies)}
                  className="px-3 py-1.5 text-sm bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg font-medium transition flex items-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Quick Replies
                </button>
                <select
                  value={selectedConversation.status}
                  onChange={(e) => handleStatusChange(e.target.value as Conversation['status'])}
                  className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg font-medium focus:ring-2 focus:ring-purple-500 outline-none"
                >
                  <option value="active">Active</option>
                  <option value="waiting">Waiting</option>
                  <option value="resolved">Resolved</option>
                  <option value="escalated">Escalated</option>
                </select>
              </div>
            </div>

            {}
            {showQuickReplies && (
              <div className="p-4 bg-purple-50 border-b">
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-600" />
                  Quick Replies (time savers! ⚡)
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {QUICK_REPLIES.map((qr) => (
                    <button
                      key={qr.id}
                      onClick={() => handleQuickReply(qr.content)}
                      className="text-left p-3 bg-white hover:bg-purple-100 rounded-xl border-2 border-purple-200 hover:border-purple-400 transition shadow-sm hover:shadow"
                    >
                      <p className="text-xs font-bold text-gray-900 mb-1">{qr.title}</p>
                      <p className="text-xs text-gray-600 line-clamp-2">{qr.content}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {}
            {showCustomerInfo && selectedConversation && (
              <CustomerInfoPanel customerId={selectedConversation.customerId} />
            )}

            {}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isBot || msg.senderId === selectedConversation.customerId ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[70%] ${msg.isBot || msg.senderId === selectedConversation.customerId ? '' : 'flex-row-reverse space-x-reverse'}`}>
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        msg.isBot
                          ? 'bg-blue-100'
                          : msg.senderId === selectedConversation.customerId
                          ? 'bg-gray-200'
                          : 'bg-purple-100'
                      }`}
                    >
                      {msg.isBot ? (
                        <Bot className="w-5 h-5 text-blue-600" />
                      ) : msg.senderId === selectedConversation.customerId ? (
                        <User className="w-5 h-5 text-gray-600" />
                      ) : (
                        <span className="text-xs font-semibold text-purple-600">
                          {msg.senderName.split(' ').map(n => n[0]).join('')}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-xs font-medium text-gray-600">{msg.senderName}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(msg.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          msg.isBot
                            ? 'bg-blue-50 border border-blue-200 text-gray-800'
                            : msg.senderId === selectedConversation.customerId
                            ? 'bg-white border border-gray-200 text-gray-800'
                            : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {}
            <div className="border-t bg-white p-4">
              <form onSubmit={handleSubmitMessage(onMessageSubmit)} className="flex items-end space-x-3 mb-3">
                <div className="flex-1">
                  <textarea
                    {...registerMessage('message')}
                    placeholder="Type your message..."
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
                  />
                  {messageErrors.message && (
                    <p className="mt-1 text-sm text-red-600">{messageErrors.message.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>

              {}
              <form onSubmit={handleSubmitNote(onNoteSubmit)} className="flex items-center space-x-2 pt-3 border-t">
                <StickyNote className="w-4 h-4 text-amber-500" />
                <input
                  {...registerNote('note')}
                  type="text"
                  placeholder="Private note (only you & team can see this)..."
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none bg-amber-50"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg font-semibold transition"
                >
                  💡 Note
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center text-gray-500 px-4">
              <div className="w-20 h-20 bg-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-4 rotate-3">
                <MessageSquare className="w-10 h-10 text-purple-400 -rotate-3" />
              </div>
              <p className="text-lg font-bold text-gray-700 mb-2">Pick a conversation</p>
              <p className="text-sm">Select a ticket from the left to start helping customers! 😊</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CustomerInfoPanel({ customerId }: { customerId: string }) {
  const [loanApps, setLoanApps] = useState<LoanApplication[]>([]);

  useEffect(() => {
    setLoanApps(getLoanApplications(customerId));
  }, [customerId]);

  return (
    <div className="p-4 bg-blue-50 border-b">
      <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
        <FileText className="w-4 h-4 text-blue-600" />
        Customer Info 📋
      </h3>
      {loanApps.length > 0 ? (
        <div className="space-y-2">
          {loanApps.map((app) => (
            <div key={app.id} className="bg-white p-3 rounded-xl border-2 border-blue-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gray-700">App #{app.id}</span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    app.status === 'approved'
                      ? 'bg-green-100 text-green-700'
                      : app.status === 'rejected'
                      ? 'bg-red-100 text-red-700'
                      : app.status === 'under_review'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {app.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-1">
                <span className="font-semibold">Type:</span> {app.type.toUpperCase()} Loan
              </p>
              <p className="text-xs text-gray-600 mb-1">
                <span className="font-semibold">Amount:</span> ₹{app.amount.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Applied:</span>{' '}
                {new Date(app.appliedAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-sm text-gray-500">No applications yet</p>
          <p className="text-xs text-gray-400 mt-1">Customer hasn't applied for loans</p>
        </div>
      )}
    </div>
  );
}


'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useChat } from '@/contexts/ChatContext';
import { getBotResponse } from '@/lib/botService';
import { Send, ArrowLeft, Bot, User, MessageSquare } from 'lucide-react';
import { Message } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const phoneSchema = z.object({
  phone: z.string().regex(/^\+91\d{10}$/, 'Please enter a valid phone number (e.g., +919876543210)'),
});

type PhoneFormData = z.infer<typeof phoneSchema>;

const messageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty').max(1000),
});

type MessageFormData = z.infer<typeof messageSchema>;

export default function CustomerChatPage() {
  const router = useRouter();
  const { user, login, logout } = useAuth();
  const { conversations, createConversation, sendMessage, getConversationMessages } = useChat();
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    register: registerPhone,
    handleSubmit: handleSubmitPhone,
    formState: { errors: phoneErrors },
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: '',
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

  useEffect(() => {
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [messages, isTyping]);

  useEffect(() => {
    if (user && !conversationId) {
      const userConversations = conversations.filter(c => c.customerId === user.id);
      if (userConversations.length > 0) {
        const latestConv = userConversations.sort((a, b) => b.updatedAt - a.updatedAt)[0];
        setConversationId(latestConv.id);
      }
    }
  }, [user, conversationId, conversations]);

  useEffect(() => {
    if (conversationId) {
      const interval = setInterval(() => {
        const msgs = getConversationMessages(conversationId);
        setMessages(msgs);
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [conversationId, getConversationMessages]);

  const onPhoneSubmit = (data: PhoneFormData) => {
    const success = login(data.phone, 'customer');
    if (success) {
      const customerName = data.phone === '+919876543210' ? 'Rahul Sharma' : 'Priya Patel';
      const convId = createConversation(
        data.phone === '+919876543210' ? 'cust1' : 'cust2',
        customerName,
        data.phone,
        'general'
      );
      setConversationId(convId);
      
      setTimeout(() => {
        sendMessage(
          convId,
          "Hey there!  Welcome to KRUX Finance!\n\nI'm your friendly support bot, and I'm here to help you out with whatever you need. I can help with:\n\n• Loan applications (business, personal, MSME)\n• Document requirements\n• Checking your application status\n• Any questions you might have\n\nSo... what brings you here today?",
          'bot',
          'KRUX Bot',
          true
        );
      }, 800);
    } else {
      alert('Invalid phone number. Please use one of the sample credentials.');
    }
  };

  const onMessageSubmit = async (data: MessageFormData) => {
    if (!conversationId || !user) return;

    const messageContent = data.message.trim();
    if (!messageContent) return;

    sendMessage(conversationId, messageContent, user.id, user.name, false);
    
    resetMessage();
    clearMessageErrors();

    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const botResponse = getBotResponse(messageContent, user.id);
    
    setIsTyping(false);

    sendMessage(conversationId, botResponse.message, 'bot', 'KRUX Bot', true);

    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    if (botResponse.requiresAgent) {
      setTimeout(() => {
        sendMessage(
          conversationId,
          "An agent will join the conversation shortly. Please hold on.",
          'bot',
          'KRUX Bot',
          true
        );
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }, 1000);
    }
  };

  const handleLogout = () => {
    logout();
    setConversationId(null);
    setMessages([]);
    router.push('/');
  };

  if (!user || !conversationId) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 rotate-3 shadow-lg">
              <MessageSquare className="w-8 h-8 text-white -rotate-3" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Let's chat! 💬</h1>
            <p className="text-gray-600 text-lg">
              Just pop in your phone number and we'll get you connected with our support team
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl shadow-md p-8 border-2 border-blue-200">
            <form onSubmit={handleSubmitPhone(onPhoneSubmit)} className="space-y-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Phone Number
                </label>
                <input
                  {...registerPhone('phone')}
                  type="text"
                  placeholder="+919876543210"
                  className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white text-lg"
                />
                {phoneErrors.phone && (
                  <p className="mt-2 text-sm text-red-600 font-medium">{phoneErrors.phone.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Start Chatting →
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-blue-300">
              <p className="text-sm text-blue-900 font-semibold mb-3">🧪 Testing? Use these numbers:</p>
              <div className="space-y-2">
                <p className="text-sm text-blue-800 bg-white/50 rounded-lg px-3 py-2">📱 +919876543210 (Rahul)</p>
                <p className="text-sm text-blue-800 bg-white/50 rounded-lg px-3 py-2">📱 +919876543211 (Priya)</p>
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
    <div className="h-screen flex flex-col bg-white">
      {}
      <header className="bg-blue-600 text-white shadow-md border-b-4 border-blue-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => router.push('/')}
                className="hover:bg-blue-700 p-2 rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-md">
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-lg font-bold">KRUX Support Bot</h1>
                  <p className="text-xs text-blue-100">● Online now</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-lg text-sm font-semibold transition shadow-sm"
            >
              End Chat
            </button>
          </div>
        </div>
      </header>

      {}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} mb-5`}
            >
              <div className={`flex items-start space-x-3 max-w-[85%] ${msg.isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${msg.isBot ? 'bg-white border-2 border-blue-200' : 'bg-blue-600'}`}>
                  {msg.isBot ? (
                    <Bot className="w-5 h-5 text-blue-600" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div
                    className={`rounded-2xl px-5 py-3 shadow-sm ${
                      msg.isBot
                        ? 'bg-white border-2 border-gray-200 text-gray-800 rounded-tl-sm'
                        : 'bg-blue-600 text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5 px-2 font-medium">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start mb-5">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-white border-2 border-blue-200 shadow-sm">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div className="bg-white border-2 border-gray-200 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm">
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {}
      <div className="border-t-2 bg-white shadow-lg">
        <div className="container mx-auto px-4 py-5">
          <form onSubmit={handleSubmitMessage(onMessageSubmit)} className="flex items-end space-x-3 max-w-3xl mx-auto">
            <div className="flex-1">
              <textarea
                {...registerMessage('message')}
                placeholder="Type your message here..."
                rows={1}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-base shadow-sm"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmitMessage(onMessageSubmit)();
                  }
                }}
              />
              {messageErrors.message && (
                <p className="mt-2 text-sm text-red-600 font-medium">{messageErrors.message.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:scale-105"
              disabled={isTyping}
            >
              <Send className="w-6 h-6" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

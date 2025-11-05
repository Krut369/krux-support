'use client';

import Link from 'next/link';
import { MessageSquare, Headphones, Sparkles, Zap, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {}
      <header className="border-b">
        <div className="container mx-auto px-4 sm:px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center rotate-3 shadow-md">
                <span className="text-white font-bold text-xl -rotate-3">K</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">KRUX Finance</h1>
                <p className="text-xs text-gray-500">Support Portal</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <span className="text-green-600 font-medium">● Online</span>
            </div>
          </div>
        </div>
      </header>

      {}
      <main className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-6xl mx-auto">
          {}
          <div className="mb-12 sm:mb-16">
            <div className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                <Sparkles className="w-4 h-4" />
                Available 24/7
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Hey there! 👋<br />Need help with your loan?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
              Whether you're applying for a new loan or checking on an existing one, 
              we're here to help. Chat with our AI bot or talk directly to our support team.
            </p>
          </div>

          {}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {}
            <Link href="/customer-chat">
              <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border-2 border-blue-200 cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full -mr-16 -mt-16 opacity-50"></div>
                <div className="relative">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                    <MessageSquare className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">For Customers</h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    Get instant answers about loan applications, required documents, or check your application status. Our AI bot is pretty smart! 🤖
                  </p>
                  <div className="flex items-center text-blue-700 font-semibold text-lg group-hover:gap-3 gap-2 transition-all">
                    Start chatting →
                  </div>
                  <div className="mt-6 pt-6 border-t border-blue-300">
                    <p className="text-sm text-blue-900 font-medium mb-2">Try these test accounts:</p>
                    <p className="text-sm text-blue-800">📱 +919876543210 (Rahul)</p>
                    <p className="text-sm text-blue-800">📱 +919876543211 (Priya)</p>
                  </div>
                </div>
              </div>
            </Link>

            {}
            <Link href="/support-dashboard">
              <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border-2 border-purple-200 cursor-pointer relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200 rounded-full -ml-16 -mb-16 opacity-50"></div>
                <div className="relative">
                  <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:-rotate-6 transition-all shadow-lg">
                    <Headphones className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">For Support Team</h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    Manage customer conversations, respond to tickets, and help customers with their queries. Full dashboard access. 💼
                  </p>
                  <div className="flex items-center text-purple-700 font-semibold text-lg group-hover:gap-3 gap-2 transition-all">
                    Open dashboard →
                  </div>
                  <div className="mt-6 pt-6 border-t border-purple-300">
                    <p className="text-sm text-purple-900 font-medium mb-2">Agent login credentials:</p>
                    <p className="text-sm text-purple-800">👤 amit.kumar</p>
                    <p className="text-sm text-purple-800">👤 sneha.singh</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {}
          <div className="bg-gray-50 rounded-3xl p-8 sm:p-12 border border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">What makes this cool?</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-blue-300 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 rotate-3">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Lightning Fast</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  No waiting around. Get instant responses from our AI bot or quick replies from our team.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-purple-300 transition-colors">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 -rotate-3">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Chat History</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  All your conversations are saved. Pick up right where you left off, anytime.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-green-300 transition-colors">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 rotate-2">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Secure & Private</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Your data is stored locally. We take your privacy seriously, always.
                </p>
              </div>
            </div>
          </div>

          {}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 italic">
              💡 Pro tip: Try asking the bot about business loans, document requirements, or application status!
            </p>
          </div>
        </div>
      </main>

      {}
      <footer className="border-t mt-12 py-8 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <p className="text-gray-600 mb-1">Built for KRUX Finance</p>
          <p className="text-sm text-gray-500">Made with Next.js, TypeScript & a whole lot of ☕</p>
        </div>
      </footer>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Zap, BarChart3, Home } from 'lucide-react';
import ScrollToTop from '@/components/shared/ScrollToTop';

export default function Layout({ children, currentPageName }) {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-gray-900">StartupPulse</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <Link to={createPageUrl('Home')}>
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPageName === 'Home' 
                    ? 'bg-indigo-50 text-indigo-600' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}>
                  🏠 Home
                </button>
              </Link>
              <Link to={createPageUrl('Assessment')}>
                <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPageName === 'Assessment' 
                    ? 'bg-indigo-50 text-indigo-600' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}>
                  📊 History
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-600 text-sm">
            StartupPulse • Measure what matters for your startup
          </p>
        </div>
      </footer>
    </div>
  );
}
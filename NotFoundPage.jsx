import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, Search } from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-brand-50 dark:bg-brand-950 text-brand-600 flex items-center justify-center font-black text-2xl">
          404
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Page Not Found</h1>
        <p className="text-sm text-slate-500 max-w-md">
          The page or resource you are looking for might have been moved or does not exist.
        </p>
        <div className="flex items-center gap-3 pt-4">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/jobs"
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            Explore Jobs
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

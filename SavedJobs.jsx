import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { JobCard } from '../../components/jobs/JobCard';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';

export const SavedJobs = () => {
  const { savedJobs } = useJobs();

  return (
    <DashboardLayout
      title="Saved Bookmarks"
      subtitle="View and apply to the job opportunities you've saved for later."
      action={
        <Link
          to="/jobs"
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-500/20 transition-all flex items-center gap-1.5"
        >
          <span>Browse More Roles</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      {savedJobs.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved jobs yet"
          description="Click the bookmark icon on any job card to save it for review or quick application later."
          actionText="Explore All Jobs"
          actionLink="/jobs"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map(job => (
            <JobCard key={job.id} job={job} layout="grid" />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

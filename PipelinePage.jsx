import React from 'react';
import { KanbanPipeline } from '../../components/recruiter/KanbanPipeline';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useJobs } from '../../context/JobContext';
import { Sparkles } from 'lucide-react';

export const PipelinePage = () => {
  const { candidates, updateCandidateStatus } = useJobs();

  return (
    <DashboardLayout
      title="Interactive Hiring Pipeline"
      subtitle="Organize talent across 6 visual stages from application to final offer."
    >
      <div className="pt-2">
        <KanbanPipeline
          candidates={candidates}
          onMoveStatus={updateCandidateStatus}
        />
      </div>
    </DashboardLayout>
  );
};

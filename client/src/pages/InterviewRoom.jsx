import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useInterviewStore } from '../store/useInterviewStore';
import ChatInterface from '../components/ChatInterface';
import ProgressDashboard from '../components/ProgressDashboard';

export default function InterviewRoom() {
  const { id } = useParams();
  const loadInterview = useInterviewStore(state => state.loadInterview);
  const interviewRecord = useInterviewStore(state => state.interviewRecord);
  const error = useInterviewStore(state => state.error);

  useEffect(() => {
    if (id && (!interviewRecord || interviewRecord._id !== id)) {
      loadInterview(id);
    }
  }, [id, loadInterview, interviewRecord]);

  if (error) return <div className="p-8 text-cyber-error font-mono">Error: {error}</div>;
  if (!interviewRecord) return <div className="p-8 text-cyber-accent font-mono animate-pulse">LOADING_SIMULATION_DATA...</div>;

  return (
    <div className="h-full flex flex-col md:flex-row overflow-hidden">
      {/* Central Chat Area */}
      <div className="flex-[2] border-r border-cyber-accent/20 h-full flex flex-col relative">
        <ChatInterface />
      </div>

      {/* Right Sidebar - Progress Dashboard */}
      <div className="flex-1 bg-cyber-dark/30 h-full overflow-y-auto">
        <ProgressDashboard />
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { useInterviewStore } from '../store/useInterviewStore';
import { Activity, Target, Zap, MessageSquare } from 'lucide-react';

export default function ProgressDashboard() {
  const liveEvaluation = useInterviewStore(state => state.liveEvaluation);

  if (!liveEvaluation) {
    return (
      <div className="p-6 h-full flex flex-col items-center justify-center text-gray-500 font-mono text-sm text-center">
        <Activity size={40} className="mb-4 opacity-50 text-cyber-accent" />
        <p>AWAITING_DATA...</p>
        <p className="text-xs mt-2 opacity-60">
          The dashboard will update after you respond to the first technical question.
        </p>
      </div>
    );
  }

  const metrics = [
    { label: 'OVERALL_SCORE', value: liveEvaluation.score, icon: Activity, color: 'text-cyber-accent' },
    { label: 'TECH_ACCURACY', value: liveEvaluation.technical_accuracy, icon: Target, color: 'text-cyber-success' },
    { label: 'DEPTH_LEVEL', value: liveEvaluation.depth, icon: Zap, color: 'text-cyber-warning' },
    { label: 'COMMUNICATION', value: liveEvaluation.communication, icon: MessageSquare, color: 'text-cyber-magenta' }
  ];

  return (
    <div className="p-6 font-mono">
      <h3 className="text-lg text-cyber-accent mb-6 border-b border-cyber-accent/30 pb-2">SYS_PERFORMANCE_METRICS</h3>
      
      <div className="space-y-6">
        {metrics.map((m, i) => (
          <motion.div 
            key={m.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex justify-between text-xs mb-2">
              <span className="flex items-center gap-2 text-gray-400">
                <m.icon size={14} className={m.color} />
                {m.label}
              </span>
              <span className={`font-bold ${m.color}`}>{m.value}%</span>
            </div>
            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${m.value}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full ${
                  m.color === 'text-cyber-accent' ? 'bg-cyber-accent shadow-cyber-neon' :
                  m.color === 'text-cyber-success' ? 'bg-cyber-success' :
                  m.color === 'text-cyber-warning' ? 'bg-cyber-warning' :
                  'bg-cyber-neon shadow-cyber-magenta'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <h4 className="text-sm text-gray-400 mb-3 uppercase tracking-wider">Latest Feedback:</h4>
        <div className="p-4 bg-cyber-dark border border-gray-800 rounded-lg text-xs leading-relaxed text-gray-300">
          {liveEvaluation.feedback}
        </div>
      </div>

      {liveEvaluation.weaknesses && liveEvaluation.weaknesses.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm text-cyber-error mb-3 uppercase tracking-wider">Identified Weaknesses:</h4>
          <ul className="space-y-2">
            {liveEvaluation.weaknesses.map((w, i) => (
              <li key={i} className="text-xs bg-cyber-error/10 text-cyber-error p-2 rounded border border-cyber-error/30">
                ⚠️ {w}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

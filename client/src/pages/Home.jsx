import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterviewStore } from '../store/useInterviewStore';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();
  const startInterview = useInterviewStore(state => state.startInterview);
  
  const [config, setConfig] = useState({
    category: 'frontend',
    targetLevel: 'mid',
    interviewStyle: 'startup'
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleStart = async () => {
    setIsLoading(true);
    const id = await startInterview(config);
    if (id) {
      navigate(`/interview/${id}`);
    } else {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-6 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-accent/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 w-full max-w-md z-10"
      >
        <h2 className="text-3xl font-mono mb-6 text-cyber-neon text-glow-magenta text-center">INIT_SEQUENCE</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-mono text-gray-400 mb-2">CATEGORY</label>
            <select 
              className="w-full bg-cyber-dark border border-gray-700 rounded-md p-3 text-white focus:border-cyber-accent focus:outline-none focus:ring-1 focus:ring-cyber-accent transition-colors"
              value={config.category}
              onChange={(e) => setConfig({...config, category: e.target.value})}
            >
              <option value="frontend">Frontend Developer</option>
              <option value="backend">Backend Developer</option>
              <option value="fullstack">Fullstack Developer</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-mono text-gray-400 mb-2">TARGET_LEVEL</label>
            <select 
              className="w-full bg-cyber-dark border border-gray-700 rounded-md p-3 text-white focus:border-cyber-accent focus:outline-none transition-colors"
              value={config.targetLevel}
              onChange={(e) => setConfig({...config, targetLevel: e.target.value})}
            >
              <option value="junior">Junior</option>
              <option value="mid">Mid-Level</option>
              <option value="senior">Senior</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-mono text-gray-400 mb-2">INTERVIEW_MODE</label>
            <select 
              className="w-full bg-cyber-dark border border-gray-700 rounded-md p-3 text-white focus:border-cyber-accent focus:outline-none transition-colors"
              value={config.interviewStyle}
              onChange={(e) => setConfig({...config, interviewStyle: e.target.value})}
            >
              <option value="startup">Startup (Practical, Fast)</option>
              <option value="tech-giant">Big Tech (Algorithmic, Strict)</option>
              <option value="relaxed">Relaxed (Conversational)</option>
            </select>
          </div>

          <button 
            onClick={handleStart}
            disabled={isLoading}
            className="w-full glass-button mt-4 py-4 rounded-md font-mono font-bold tracking-widest disabled:opacity-50"
          >
            {isLoading ? 'CONNECTING...' : 'START_SIMULATION //>'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

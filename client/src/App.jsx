import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import InterviewRoom from './pages/InterviewRoom';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Simple Navbar */}
        <header className="px-6 py-4 border-b border-cyber-accent/20 bg-cyber-dark/50 backdrop-blur-sm">
          <h1 className="text-xl font-mono text-cyber-accent text-glow">
            NEURAL_INTERVIEW<span className="animate-pulse">_</span>
          </h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/interview/:id" element={<InterviewRoom />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

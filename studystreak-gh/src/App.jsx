 import { useState } from 'react';
 import Sidebar from './Components/SideBar';
 import Dashboard from './Components/Dashboard';
 import Timer from './Components/Timer';
 import History from './Components/History';
 import Milestone from './Components/Milestone';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
   const [streakCount] = useState(5);
  // Main state array holding all recorded study sessions
  const [sessions, setSessions] = useState(() => {
  const saved = localStorage.getItem('studySessions');
  return saved ? JSON.parse(saved) : [];
});
 

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <main className="ml-64 flex-1 p-8">
        {activeTab === 'dashboard' && (
          <Dashboard 
            sessions={sessions} 
            streakCount={streakCount} 
            dailyGoal={120} 
            setActiveTab={setActiveTab} 
          />
        )}
        {activeTab === 'timer' && (
          <Timer 
            sessions={sessions} 
            setSessions={setSessions} 
            setActiveTab={setActiveTab} 
          />
        )}
        {activeTab === 'history' && <History sessions={sessions} />}
        {activeTab === 'milestone' && <Milestone streakCount={streakCount} sessions={sessions} />}
      </main>
    </div>
  );
}

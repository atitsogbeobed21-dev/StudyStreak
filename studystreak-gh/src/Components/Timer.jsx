 import { useState, useEffect } from 'react';

const Timer = ({setSessions}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [topic, setTopic] = useState('');
  const [selectedMinutes, setSelectedMinutes] = useState(25);

  // Offline Logger state
  const [offlineTopic, setOfflineTopic] = useState('');
  const [offlineDuration, setOfflineDuration] = useState('');

  // Helper function to save a completed session
 const handleSaveSession = (sessionTopic, durationMins) => {
  const newSession = {
    topic: sessionTopic,
    duration: durationMins,
    date: new Date().toLocaleDateString(),
  };
  setSessions((prevSessions) => {
    const updated = [newSession, ...prevSessions]

    localStorage.setItem('studySessions', JSON.stringify(updated))

    return updated;
 });
};

  // Countdown timer logic using useEffect
   useEffect(() => {
  let timer;
  if (isRunning) {
    timer = setInterval(() => {
      setTimeLeft((prev) => {
        // If the next second will hit 0 or below:
        if (prev <= 1) {
          setIsRunning(false);
          alert('Focus session completed! Great job! 🎉');
            
        //   Direct inline session saving logic
          const newSession = {
            topic: topic,
            duration: selectedMinutes,
            date: new Date().toLocaleDateString(),
          };
          setSessions((prevSessions) => [newSession, ...prevSessions]);

          return 0; // stop at 0
        }
        return prev - 1; // otherwise, decrement normally
      });
    }, 1000);
  }
  
  return () => clearInterval(timer);
}, [isRunning, topic, selectedMinutes, setSessions]); 

  // Handle preset selector buttons
  const handlePreset = (mins) => {
    setSelectedMinutes(mins);
    setTimeLeft(mins * 60);
    setIsRunning(false);
  };

  // Handle manual offline session submission
  const handleOfflineSubmit = (e) => {
    e.preventDefault();
    if (!offlineTopic || !offlineDuration) return;
    handleSaveSession(offlineTopic, offlineDuration);
    setOfflineTopic('');
    setOfflineDuration('');
    alert('Offline study session logged successfully! 📚');
  };

  // Format time as MM:SS
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Focus Timer & Session Logger ⏱️</h2>
        <p className="text-slate-400 text-sm">Run a live deep work session or log your offline study hours.</p>
      </div>

      {/* Main Grid: Timer on left, Offline Logger on right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deep Focus Timer Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">Deep Focus Timer</h3>
              {/* Time Presets */}
              <div className="flex flex-wrap gap-1.5">
                {[15, 25, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => handlePreset(mins)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedMinutes === mins
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Input */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                What are you studying?
              </label>
              <input
                type="text"
                placeholder="e.g., React State & Hooks"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Big Timer Display */}
          <div className="text-center my-8">
            <span className="text-6xl sm:text-7xl font-extrabold text-white tracking-wider font-mono">
              {formattedTime}
            </span>
          </div>

          {/* Timer Controls */}
          <div className="flex gap-3">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-colors ${
                isRunning
                  ? 'bg-amber-600 hover:bg-amber-500 text-white'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {isRunning ? 'Pause Timer' : 'Start Timer'}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setTimeLeft(selectedMinutes * 60);
              }}
              className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm rounded-xl transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Log Offline Session Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <form onSubmit={handleOfflineSubmit} className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Log Offline Session</h3>
              <p className="text-xs text-slate-400">Studied with physical books or offline? Log your hours here.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Course or Topic
              </label>
              <input
                type="text"
                placeholder="e.g., Data Structures Chapter 4"
                value={offlineTopic}
                onChange={(e) => setOfflineTopic(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Duration (in minutes)
              </label>
              <input
                type="number"
                placeholder="e.g., 90"
                value={offlineDuration}
                onChange={(e) => setOfflineDuration(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors text-sm"
            >
              Save Study Session
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Timer;
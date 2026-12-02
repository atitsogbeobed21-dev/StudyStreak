 

const Dashboard = ({ sessions = [], streakCount = 5, dailyGoal = 120, setActiveTab }) => {
  // Calculate total minutes studied today
  const today = new Date().toLocaleDateString();
  const todaySessions = sessions.filter((session) => session.date === today);
  const minutesStudiedToday = todaySessions.reduce((total, session) => total + session.duration, 0);

  // Calculate progress percentage (capped at 100%)
  const progressPercentage = Math.min(Math.round((minutesStudiedToday / dailyGoal) * 100), 100);

 
  // Build the current week (Mon - Sun) and check if a session exists for each day
  const getCurrentWeekConsistency = () => {
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 (Sun) to 6 (Sat)
   
    // Find today's date at midnight for accurate comparison
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    // Calculate distance to this week's Monday
    const distanceToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    
    const monday = new Date(todayMidnight);
    monday.setDate(todayMidnight.getDate() + distanceToMonday);

    return dayNames.map((dayName, index) => {
      const targetDate = new Date(monday);
      targetDate.setDate(monday.getDate() + index);
      const dateString = targetDate.toLocaleDateString();

      // Check if at least one session was logged on this date
      const hasSession = sessions.some((session) => session.date === dateString);

      return {
        day: dayName,
        completed: hasSession,
        isFreeze: dayName === 'Sun' && !hasSession, // Sunday acts as automatic freeze day if no session
      };
    });
  };

  const weekDays = getCurrentWeekConsistency();

  return (
    <div className="space-y-6">
      {/* Top Welcome Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Welcome back, Obed! 👋</h2>
          <p className="text-slate-400 text-sm">Keep your academic momentum going today.</p>
        </div>
        <button
          onClick={() => setActiveTab('timer')}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-xl transition-colors self-start"
        >
          + Start Focus Session
        </button>
      </header>

      {/* Streak Hero Card */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-2xl text-4xl">
            🔥
          </div>
          <div>
            <p className="text-sm text-slate-400 font-medium">Current Study Streak</p>
            <h3 className="text-3xl font-extrabold text-white mt-0.5">{streakCount} Days</h3>
            <p className="text-xs text-slate-500 mt-1">Personal Best: 12 Days</p>
          </div>
        </div>

        {/* Streak Freeze Status */}
        <div className="bg-slate-800/70 border border-slate-700 px-4 py-3 rounded-xl flex items-center gap-3">
          <span className="text-xl">❄️</span>
          <div>
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Streak Freeze Ready</p>
            <p className="text-xs text-slate-400">Protects your Sunday rest day</p>
          </div>
        </div>
      </section>

      {/* Daily Goal Progress */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex justify-between items-end mb-3">
          <div>
            <h3 className="text-lg font-bold text-white">Today's Study Goal</h3>
            <p className="text-sm text-slate-400">
              {minutesStudiedToday} mins completed of {dailyGoal} mins target
            </p>
          </div>
          <span className="text-xl font-bold text-blue-500">{progressPercentage}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </section>

      {/* Bottom Grid: 7-Day Consistency & Recent Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 7-Day Consistency Tracker */}
        <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-4">This Week's Consistency</h3>
          <div className="grid grid-cols-7 gap-2 text-center">
            {weekDays.map((item) => (
              <div key={item.day} className="flex flex-col items-center gap-2">
                <span className="text-xs text-slate-400 font-medium">{item.day}</span>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border ${
                    item.completed
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : item.isFreeze
                      ? 'bg-blue-500/10 border-blue-500/40 text-blue-400'
                      : 'bg-slate-800 border-slate-700 text-slate-600'
                  }`}
                >
                  {item.completed ? '✓' : item.isFreeze ? '❄️' : '•'}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Study Logs */}
        <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">Recent Study Logs</h3>
            <button
              onClick={() => setActiveTab('history')}
              className="text-xs text-blue-400 hover:underline"
            >
              View All
            </button>
          </div>

          {sessions.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">No sessions logged yet. Start your timer to log your first session!</p>
          ) : (
            <ul className="space-y-3">
              {sessions.slice(0, 3).map((session, index) => (
                <li
                  key={index}
                  className="bg-slate-800/50 border border-slate-800 p-3 rounded-xl flex justify-between items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{session.topic}</p>
                    <p className="text-xs text-slate-400">{session.date}</p>
                  </div>
                  <span className="text-xs font-bold bg-blue-600/20 text-blue-400 px-3 py-1 rounded-lg">
                    {session.duration} mins
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
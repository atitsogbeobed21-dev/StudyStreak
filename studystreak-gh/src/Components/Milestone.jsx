

const Milestone = ({ streakCount = 5, sessions = [] }) => {
  // Calculate total minutes studied across all sessions

// 1. Check if the sessions array has at least 1 item
const isFirstStepUnlocked = sessions.length > 0;

// 2. Check if total study minutes reach 120 mins
const totalMinutes = sessions.reduce((acc, curr) => acc + Number(curr.duration), 0);
const isDeepWorkerUnlocked = totalMinutes >= 120;

  // Define achievement badges and dynamically check if unlocked
  const badges = [
    {
      id: 1,
      title: 'First Step',
      description: 'Log your very first study session.',
      icon: '🌱',
      unlocked:  isFirstStepUnlocked,
    },
    {
      id: 2,
      title: '5-Day Hustler',
      description: 'Maintain an active study streak for 5 days.',
      icon: '🔥',
      unlocked:  streakCount >= 5,
    },
    {
      id: 3,
      title: 'Deep Worker',
      description: 'Accumulate at least 120 total minutes of study time.',
      icon: '🧠',
      unlocked: isDeepWorkerUnlocked,
    },
    {
      id: 4,
      title: '2-Week Unstoppable',
      description: 'Reach a 14-day study streak.',
      icon: '🏆',
      unlocked: streakCount >= 14,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Milestones & Badges 🏅</h2>
        <p className="text-slate-400 text-sm">Track your long-term consistency rewards and streak protection rules.</p>
      </div>

      {/* Streak Freeze Explainer Card */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl text-3xl">
            ❄️
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">How Streak Freeze Works</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Every 5 consecutive days of hitting your study goal earns you 1 Streak Freeze. If you miss a planned rest day (like Sunday), your freeze activates automatically so your streak stays safe.
            </p>
          </div>
        </div>
        <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0">
          1 Freeze Active
        </span>
      </section>

      <span className={isFirstStepUnlocked ? "text-green-400" : "text-gray-500"}>
  {isFirstStepUnlocked ? "Unlocked" : "Locked"}
</span>

      {/* Achievement Badges Grid */}
      <section>
        <h3 className="text-lg font-bold text-white mb-4">Your Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-6 rounded-2xl border flex items-center gap-4 transition-all ${
                badge.unlocked
                  ? 'bg-slate-900 border-emerald-500/40'
                  : 'bg-slate-900/40 border-slate-800 opacity-60'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
                  badge.unlocked ? 'bg-emerald-500/10' : 'bg-slate-800 grayscale'
                }`}
              >
                {badge.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-base">{badge.title}</h4>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                      badge.unlocked
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {badge.unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Milestone;
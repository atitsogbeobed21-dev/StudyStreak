import { useState } from 'react';

const History = ({ sessions = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter sessions based on what the user types in the search bar
  const filteredSessions = sessions.filter((session) =>
    session.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Study History 📚</h2>
        <p className="text-slate-400 text-sm">Review all your past study sessions and check your consistency.</p>
      </div>

      {/* Search / Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <input
          type="text"
          placeholder="Search by topic or course (e.g., React, Data Structures)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Sessions List Card */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-4">
          Logged Sessions ({filteredSessions.length})
        </h3>

        {filteredSessions.length === 0 ? (
          <p className="text-sm text-slate-500 py-6 text-center">
            No study sessions found. Start a focus timer or log an offline session to see them here!
          </p>
        ) : (
          <ul className="space-y-3">
            {filteredSessions.map((session, index) => (
              <li
                key={index}
                className="bg-slate-800/50 border border-slate-800 p-4 rounded-xl flex justify-between items-center"
              >
                <div>
                  <p className="text-base font-semibold text-white">{session.topic}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Date: {session.date}</p>
                </div>
                <span className="text-sm font-bold bg-blue-600/20 text-blue-400 px-4 py-1.5 rounded-xl">
                  {session.duration} mins
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default History;
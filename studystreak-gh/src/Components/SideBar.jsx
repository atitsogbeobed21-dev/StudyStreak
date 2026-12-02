 
 
 const SideBar = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard'},
        {id: 'timer', label: 'Focus Timer'},
        { id: 'history', label: 'Study History'},
        { id: 'milestone', label: 'Milestone'},
    ];
   return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white flex flex-col justify-between p-6 border-r border-slate-800">
        {/* Brand Header */}
        <div>
     <div className="flex items-center gap-3 mb-10"> 
        <span>🔥</span>
        <h1>StudyStreak GH</h1>
        </div>
        {/* Navigation Link */}
        <nav>
            <ul className="space-y-2">
                {navItems.map((item) => (
            <li key={item.id}>
                <button onClick={() => setActiveTab(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-color ${
                activeTab === item.id
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                >
                    {item.label}
                </button>
            </li>
           ))}
            </ul>
        </nav>
     </div>
{/* Bottom Utility Area */}
<div className="bg-slate-900 p-4 rounded-xl border-full border-slate-600">
<p className="text-xs text-slate-400 tracking-wide font-semibold">Dialy Goal</p>
<p className="text-sm text-slate-200 font-medium mt-1">Target: 2 Hours / Day</p>
</div>
     </aside>
   )
 }
 
 export default SideBar;
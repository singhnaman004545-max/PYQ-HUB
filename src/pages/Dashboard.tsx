import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Sun, 
  Moon, 
  Calendar, 
  ChevronDown, 
  TrendingUp, 
  Clock, 
  LogOut,
  LogIn
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const ACTIVITY_DATA = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.8 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4.2 },
  { day: 'Fri', hours: 3.0 },
  { day: 'Sat', hours: 5.5 }, // Highlighted in image
  { day: 'Sun', hours: 2.0 },
];

export default function Dashboard() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [averageEnabled, setAverageEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className={cn("min-h-screen font-sans transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
      
      {/* Header */}
      <header className={cn("flex items-center justify-between px-4 py-4 sticky top-0 z-20 backdrop-blur-md", isDarkMode ? "bg-[#09090b]/80" : "bg-white/80")}>
        <div className="flex items-center gap-3">
          <button className={cn("p-2 rounded-full transition-colors", isDarkMode ? "hover:bg-white/10" : "hover:bg-gray-100")}>
            <Menu className="w-6 h-6" />
          </button>
          <span className="text-lg font-medium">Home</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className={cn("p-2 rounded-full border transition-colors", isDarkMode ? "border-white/10 hover:bg-white/10" : "border-gray-200 hover:bg-gray-100")}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          {user ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={handleLogout}
                className={cn("p-2 rounded-full border transition-colors text-red-400 hover:text-red-300", isDarkMode ? "border-white/10 hover:bg-white/10" : "border-gray-200 hover:bg-gray-100")}
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className={cn("flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors", isDarkMode ? "bg-white text-black hover:bg-gray-200" : "bg-gray-900 text-white hover:bg-gray-800")}
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          )}
        </div>
      </header>

      <main className="px-4 pb-24 space-y-6 max-w-md mx-auto md:max-w-2xl lg:max-w-4xl">
        
        {/* Welcome Section */}
        <section className="mt-2">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Welcome back, {user?.displayName?.split(' ')[0] || 'Guest'} <span className="animate-wave">👋</span>
          </h1>
          <p className={cn("text-sm mt-1", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
            {user ? "Board exams are on! All the best!" : "Login to track your progress and access personalized content."}
          </p>
          
          {user && (
            <div className="flex gap-3 mt-5">
              <div className={cn("flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium", isDarkMode ? "bg-[#1c1c1e] border-white/5" : "bg-white border-gray-200")}>
                <span className="text-orange-500">🔥</span> 2 Days Streak
              </div>
              <div className={cn("flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium", isDarkMode ? "bg-[#1c1c1e] border-white/5" : "bg-white border-gray-200")}>
                Goal: 99.8%
              </div>
            </div>
          )}
        </section>

        {/* Activity Chart Card */}
        <section className={cn("p-5 rounded-3xl border", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
          <div className="flex items-center gap-3 mb-6">
            <button className={cn("px-4 py-2 rounded-full text-sm font-medium border", isDarkMode ? "bg-[#27272a] border-white/5 text-white" : "bg-gray-100 border-gray-200 text-gray-900")}>
              Feb 2026
            </button>
            <button className={cn("p-2 rounded-full border", isDarkMode ? "bg-[#27272a] border-white/5 text-zinc-400" : "bg-gray-100 border-gray-200 text-gray-500")}>
              <Calendar className="w-5 h-5" />
            </button>
            <div className="flex-1" />
            <button className={cn("flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border", isDarkMode ? "bg-[#27272a] border-white/5 text-white" : "bg-gray-100 border-gray-200 text-gray-900")}>
              Weekly <ChevronDown className="w-4 h-4 text-zinc-500" />
            </button>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ACTIVITY_DATA}>
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? '#27272a' : '#ffffff', 
                    border: isDarkMode ? 'none' : '1px solid #e5e7eb', 
                    borderRadius: '8px', 
                    color: isDarkMode ? '#fff' : '#000',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                  }}
                />
                <Bar dataKey="hours" radius={[4, 4, 4, 4]}>
                  {ACTIVITY_DATA.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.day === 'Sat' ? '#d9f99d' : (isDarkMode ? '#27272a' : '#e5e7eb')} 
                    />
                  ))}
                </Bar>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDarkMode ? '#71717a' : '#9ca3af', fontSize: 12 }} 
                  dy={10}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <button className={cn("w-full mt-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium border transition-colors", 
            isDarkMode ? "border-white/10 hover:bg-white/5 text-zinc-300" : "border-gray-200 hover:bg-gray-50 text-gray-700")}>
            <TrendingUp className="w-4 h-4" />
            Weekly Activity
          </button>
        </section>

        {/* Toggles Card */}
        <section className={cn("px-6 py-4 rounded-3xl border flex items-center justify-between", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Average</span>
            <Switch checked={averageEnabled} onCheckedChange={setAverageEnabled} isDarkMode={isDarkMode} />
          </div>
          <div className={cn("h-6 w-px", isDarkMode ? "bg-white/10" : "bg-gray-200")} />
          <div className="flex items-center gap-4">
            <span className={cn("text-sm font-medium", isDarkMode ? "text-zinc-400" : "text-gray-500")}>Notifications</span>
            <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} isDarkMode={isDarkMode} />
          </div>
        </section>

        {/* PYQ Card */}
        <section className={cn("relative p-6 rounded-3xl border overflow-hidden", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
          <div className="relative z-10 max-w-[70%]">
            <h2 className="text-xl font-bold mb-2">Previous Year Questions</h2>
            <p className={cn("text-sm mb-6 leading-relaxed", isDarkMode ? "text-zinc-400" : "text-gray-600")}>
              Practice with real CBSE board exam questions. Chapter-wise organization with AI-powered explanations.
            </p>
            <Link 
              to="/pyq-selection" 
              className="inline-block px-6 py-3 rounded-xl bg-[#d9f99d] text-black font-semibold text-sm hover:bg-[#bef264] transition-colors"
            >
              Browse PYQs
            </Link>
          </div>
          
          {/* Decorative Background Element */}
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-32 h-40 border-4 border-[#27272a] rounded-xl opacity-50 rotate-12" />
          <div className="absolute top-1/2 right-4 -translate-y-1/2 w-32 h-40 border-4 border-[#d9f99d] rounded-xl opacity-20 rotate-6" />
        </section>

        {/* Study Time Card */}
        <section className={cn("p-6 rounded-3xl border", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
          <div className="flex items-center gap-2 mb-4">
            <Clock className={cn("w-4 h-4", isDarkMode ? "text-zinc-400" : "text-gray-400")} />
            <span className={cn("text-xs font-bold tracking-wider uppercase", isDarkMode ? "text-zinc-500" : "text-gray-500")}>Study Time</span>
          </div>
          
          <div className="mb-1">
            <span className="text-4xl font-bold">6 min</span>
          </div>
          <p className={cn("text-sm mb-6", isDarkMode ? "text-zinc-500" : "text-gray-500")}>Today's session</p>
          
          <div className={cn("h-px w-full mb-4", isDarkMode ? "bg-white/5" : "bg-gray-100")} />
          
          <div className="flex items-center justify-between">
            <span className={cn("text-sm", isDarkMode ? "text-zinc-400" : "text-gray-600")}>Daily Goal</span>
            <span className="text-sm font-bold">2h 00m</span>
          </div>
        </section>

        {/* Study Tools */}
        <section>
          <h3 className={cn("text-xs font-bold tracking-wider uppercase mb-4 ml-2", isDarkMode ? "text-zinc-500" : "text-gray-500")}>Study Tools</h3>
          <div className={cn("p-5 rounded-3xl border flex items-center justify-between", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
            <div className="flex items-center gap-3">
              <span className="font-medium">Mock Tests</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#451a03] text-[#fb923c] text-[10px] font-bold tracking-wide border border-[#fb923c]/20">
              COMING SOON
            </span>
          </div>
        </section>

      </main>
    </div>
  );
}

function Switch({ checked, onCheckedChange, isDarkMode }: { checked: boolean; onCheckedChange: (c: boolean) => void; isDarkMode: boolean }) {
  return (
    <button 
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out relative",
        checked ? (isDarkMode ? "bg-zinc-600" : "bg-indigo-600") : (isDarkMode ? "bg-zinc-800" : "bg-gray-300")
      )}
    >
      <div 
        className={cn(
          "w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out",
          checked ? "translate-x-5" : "translate-x-0"
        )} 
      />
    </button>
  );
}

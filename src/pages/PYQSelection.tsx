import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Sun, 
  Moon, 
  BookOpen, 
  Target, 
  Heart, 
  ChevronRight,
  GraduationCap,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

export default function PYQSelection() {
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className={cn("min-h-screen font-sans transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
      
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 sticky top-0 z-20 bg-inherit/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/')}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center tracking-tighter font-sans select-none">
            <span className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>PYQ</span>
            <span className="text-xl font-bold bg-[#F59E0B] text-black px-1 rounded ml-0.5">HUB</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <main className="px-4 pb-24 space-y-8 max-w-md mx-auto md:max-w-2xl lg:max-w-4xl mt-2">
        
        {/* Title Section */}
        <div>
          <h1 className="text-2xl font-bold mb-3">Previous Year Questions</h1>
          <span className="inline-block px-3 py-1 rounded-full bg-[#1a2e05] text-[#bef264] text-xs font-medium mb-4 border border-[#bef264]/20">
            More exams coming soon
          </span>
          <p className={cn("text-sm leading-relaxed", isDarkMode ? "text-zinc-400" : "text-gray-600")}>
            Practice with official exam questions. AI-powered answers and explanations.
          </p>
        </div>

        {/* Board Exams Section */}
        <section>
          <h2 className={cn("text-xs font-bold tracking-wider uppercase mb-4", isDarkMode ? "text-zinc-500" : "text-gray-500")}>
            BOARD EXAMS
          </h2>
          
          <div className={cn("p-6 rounded-3xl border", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
            <div className="flex items-start justify-between mb-6">
              <div className="flex gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", isDarkMode ? "bg-[#27272a]" : "bg-gray-100")}>
                  <BookOpen className={cn("w-6 h-6", isDarkMode ? "text-[#bef264]" : "text-green-600")} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Boards</h3>
                  <p className={cn("text-sm mt-1", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
                    CBSE Class 10 & 12 Board Exam PYQs
                  </p>
                </div>
              </div>
              <ChevronRight className={cn("w-5 h-5", isDarkMode ? "text-zinc-600" : "text-gray-400")} />
            </div>

            <div className="flex gap-3">
              <Link 
                to="/class/12"
                className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-colors", 
                  isDarkMode ? "bg-[#27272a] hover:bg-[#3f3f46] text-zinc-300" : "bg-gray-100 hover:bg-gray-200 text-gray-700")}
              >
                Class 12
              </Link>
              <Link 
                to="/class/10"
                className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-colors", 
                  isDarkMode ? "bg-[#27272a] hover:bg-[#3f3f46] text-zinc-300" : "bg-gray-100 hover:bg-gray-200 text-gray-700")}
              >
                Class 10
              </Link>
            </div>
          </div>
        </section>

        {/* Competitive Exams Section */}
        <section className="space-y-4">
          <h2 className={cn("text-xs font-bold tracking-wider uppercase mb-4", isDarkMode ? "text-zinc-500" : "text-gray-500")}>
            COMPETITIVE EXAMS
          </h2>

          {/* JEE Card */}
          <div className={cn("p-5 rounded-3xl border flex items-center gap-4 opacity-75", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0", isDarkMode ? "bg-[#27272a]" : "bg-gray-100")}>
              <Target className={cn("w-6 h-6", isDarkMode ? "text-[#bef264]" : "text-green-600")} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold">JEE</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#1a2e05] text-[#bef264] text-[10px] font-bold tracking-wide border border-[#bef264]/20">
                  Coming Soon
                </span>
              </div>
              <p className={cn("text-sm truncate", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
                JEE Main & Advanced PYQs
              </p>
            </div>
          </div>

          {/* NEET Card */}
          <div className={cn("p-5 rounded-3xl border flex items-center gap-4 opacity-75", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0", isDarkMode ? "bg-[#27272a]" : "bg-gray-100")}>
              <Heart className={cn("w-6 h-6", isDarkMode ? "text-[#bef264]" : "text-green-600")} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold">NEET</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#1a2e05] text-[#bef264] text-[10px] font-bold tracking-wide border border-[#bef264]/20">
                  Coming Soon
                </span>
              </div>
              <p className={cn("text-sm truncate", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
                Medical Entrance Exam PYQs
              </p>
            </div>
          </div>

          {/* CUET Card */}
          <div className={cn("p-5 rounded-3xl border flex items-center gap-4 opacity-75", isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200")}>
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0", isDarkMode ? "bg-[#27272a]" : "bg-gray-100")}>
              <GraduationCap className={cn("w-6 h-6", isDarkMode ? "text-[#bef264]" : "text-green-600")} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold">CUET</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#1a2e05] text-[#bef264] text-[10px] font-bold tracking-wide border border-[#bef264]/20">
                  Coming Soon
                </span>
              </div>
              <p className={cn("text-sm truncate", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
                Common University Entrance Test
              </p>
            </div>
          </div>

        </section>

      </main>
    </div>
  );
}

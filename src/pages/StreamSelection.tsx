import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Menu, 
  Sun, 
  Moon, 
  ArrowLeft, 
  Atom, 
  Dna, 
  Microscope, 
  Briefcase,
  Palette
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

export default function StreamSelection() {
  const { classId } = useParams<{ classId: string }>();
  const activeClassId = classId || '12';
  const { isDarkMode, toggleTheme } = useTheme();

  const streams = [
    {
      id: 'PCM',
      name: 'PCM (Science)',
      subjects: 'Physics, Chemistry, Mathematics',
      icon: Atom,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      borderColor: 'border-blue-400/20'
    },
    {
      id: 'PCB',
      name: 'PCB (Medical)',
      subjects: 'Physics, Chemistry, Biology',
      icon: Dna,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      borderColor: 'border-green-400/20'
    },
    {
      id: 'PCMB',
      name: 'PCMB (Science)',
      subjects: 'Physics, Chemistry, Mathematics, Biology',
      icon: Microscope,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      borderColor: 'border-purple-400/20'
    },
    {
      id: 'Commerce',
      name: 'Commerce',
      subjects: 'Accountancy, Business Studies, Economics',
      icon: Briefcase,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      borderColor: 'border-yellow-400/20'
    },
    {
      id: 'Arts',
      name: 'Arts / Humanities',
      subjects: 'History, Geography, Political Science',
      icon: Palette,
      color: 'text-pink-400',
      bgColor: 'bg-pink-400/10',
      borderColor: 'border-pink-400/20'
    }
  ];

  return (
    <div className={cn("min-h-screen font-sans transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
      
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 sticky top-0 z-20 bg-inherit/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <Menu className="w-6 h-6" />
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

      <main className="px-4 pb-24 space-y-6 max-w-md mx-auto md:max-w-2xl lg:max-w-4xl mt-2">
        
        {/* Sub-header */}
        <div className="flex items-center gap-4 mb-6">
          <Link 
            to="/pyq-selection"
            className={cn("p-2 rounded-xl transition-colors", isDarkMode ? "bg-[#27272a] hover:bg-[#3f3f46]" : "bg-gray-200 hover:bg-gray-300")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold">Class {activeClassId} PYQs</h1>
            <p className={cn("text-sm", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
              Select your stream
            </p>
          </div>
        </div>

        {/* Stream Cards */}
        <div className="grid gap-4">
          {streams.map((stream) => (
            <Link
              key={stream.id}
              to={`/class/${activeClassId}/stream/${stream.id}`}
              className={cn(
                "p-5 rounded-3xl border transition-all hover:scale-[1.02] active:scale-[0.98]",
                isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200",
                stream.borderColor
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0", stream.bgColor)}>
                  <stream.icon className={cn("w-6 h-6", stream.color)} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{stream.name}</h3>
                  <p className={cn("text-sm leading-relaxed", isDarkMode ? "text-zinc-400" : "text-gray-500")}>
                    {stream.subjects}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </main>
    </div>
  );
}

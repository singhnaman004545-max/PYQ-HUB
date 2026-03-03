import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun, ArrowRight, Sparkles, Calendar, BarChart3, Target, Bookmark, Brain, MessageSquare, Bot, Folder } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const HomePage = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen overflow-x-hidden font-sans transition-colors duration-300 ${isDarkMode ? 'bg-[#0B1120] text-white selection:bg-amber-500/30 selection:text-amber-200' : 'bg-gray-50 text-gray-900 selection:bg-amber-500/20 selection:text-amber-900'}`}>
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className={`absolute inset-0 bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] ${isDarkMode ? 'bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] opacity-[0.15]' : 'bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] opacity-[0.4]'}`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex justify-between items-center py-6">
          <div className="flex items-center gap-2">
            <div className="flex items-center tracking-tighter font-sans select-none">
              <span className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>PYQ</span>
              <span className="text-2xl font-bold bg-[#F59E0B] text-black px-1 rounded ml-0.5">HUB</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors border ${isDarkMode ? 'bg-[#1E293B] text-amber-400 hover:bg-[#334155] border-white/5' : 'bg-white text-amber-500 hover:bg-gray-100 border-gray-200 shadow-sm'}`}
            >
              {isDarkMode ? <Sun size={20} fill="currentColor" /> : <Moon size={20} fill="currentColor" />}
            </button>

          </div>
        </header>

        {/* Hero Section */}
        <main className="pt-12 pb-20 flex flex-col items-center text-center">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-sm mb-8 border ${isDarkMode ? 'bg-[#1E293B]/80 border-white/10' : 'bg-white/80 border-gray-200 shadow-sm'}`}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className={`text-[10px] sm:text-xs font-medium tracking-[0.15em] uppercase ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              CBSE Class 10 & 12 — Last 10 Years
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-serif font-medium leading-[1.1] mb-6 tracking-tight"
          >
            The <span className="text-[#F59E0B] italic">Ultimate</span><br />
            PYQ Study<br />
            Hub
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Welcome to your smartest way to crack board exams. Explore 10 years of CBSE past papers with instant AI-powered explanations, step-by-step solutions, and a doubt-solver that actually understands you.
          </motion.p>

          {/* Footer of Hero */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/5 text-xs sm:text-sm text-[#F59E0B] mb-16"
          >
            <Sparkles size={12} fill="currentColor" />
            <span className="font-medium tracking-wide">Crafted with 💛 by Naman Singh</span>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl border-y py-8 mb-16 ${isDarkMode ? 'border-white/5' : 'border-gray-200'}`}
          >
            <div className={`text-center border-r last:border-0 ${isDarkMode ? 'border-white/5' : 'border-gray-200'}`}>
              <div className="text-3xl font-serif text-[#F59E0B]">1000+</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Questions</div>
            </div>
            <div className={`text-center border-r last:border-0 ${isDarkMode ? 'border-white/5' : 'border-gray-200'}`}>
              <div className="text-3xl font-serif text-[#F59E0B]">10 <span className="text-xl">Yrs</span></div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Coverage</div>
            </div>
            <div className={`text-center border-r last:border-0 ${isDarkMode ? 'border-white/5' : 'border-gray-200'}`}>
              <div className="text-3xl font-serif text-[#F59E0B]">AI</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Powered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif text-[#F59E0B]">Free</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Forever</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto mb-24"
          >
            <button 
              onClick={() => navigate('/pyq-selection')}
              className="flex-1 group relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 p-[1px] focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#0B1120]"
            >
              <div className={`relative flex items-center justify-center gap-2 hover:bg-transparent transition-colors duration-300 rounded-[11px] px-8 py-3.5 h-full w-full group-hover:text-white font-medium ${isDarkMode ? 'bg-[#0B1120] text-white' : 'bg-white text-gray-900'}`}>
                <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 opacity-100 group-hover:opacity-0 transition-opacity duration-300 rounded-[11px]"></span>
                <span className={`relative z-10 flex items-center gap-2 font-bold ${isDarkMode ? 'text-[#0B1120]' : 'text-white group-hover:text-[#0B1120]'}`}>
                   <Folder size={18} className={`transition-colors ${isDarkMode ? 'text-amber-900 group-hover:text-white' : 'text-white group-hover:text-white'}`} fill="currentColor" /> Browse PYQs <ArrowRight size={18} />
                </span>
              </div>
              {/* Override for exact look - solid orange button */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center gap-2 text-[#0B1120] font-bold px-8 py-3.5 rounded-xl hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all">
                 <Folder size={18} className="text-amber-900/80" fill="currentColor" /> Browse PYQs <ArrowRight size={18} />
              </div>
            </button>
            
            <button 
              onClick={scrollToFeatures}
              className={`flex-1 flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-medium border transition-all ${isDarkMode ? 'bg-[#1E293B] text-white border-white/10 hover:bg-[#334155] hover:border-white/20' : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm'}`}
            >
              <Sparkles size={16} className="text-amber-400" /> See Features
            </button>
          </motion.div>

          {/* Section Header */}
          <div id="features-section" className="text-center mb-16 scroll-mt-24">
            <div className="text-[#F59E0B] text-xs font-bold tracking-[0.2em] uppercase mb-4">What's Inside</div>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Everything you need to<br />ace your boards</h2>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
            
            {/* Card 1: AI Explanations */}
            <FeatureCard 
              icon={<Bot size={24} className={isDarkMode ? "text-gray-300" : "text-gray-600"} />}
              title="AI Explanations"
              description="Every question comes with a detailed, step-by-step AI explanation that breaks down the concept so you truly understand — not just memorize."
              iconBg={isDarkMode ? "bg-[#334155]/50" : "bg-slate-100"}
              isDarkMode={isDarkMode}
            />

            {/* Card 2: AI Doubt Solver */}
            <FeatureCard 
              icon={<MessageSquare size={24} className={isDarkMode ? "text-gray-300" : "text-gray-600"} />}
              title="AI Doubt Solver"
              description="Stuck on a step? Ask the AI anything about a question and get an instant, contextual answer — like having a tutor available 24/7."
              iconBg={isDarkMode ? "bg-[#1E3A8A]/30" : "bg-blue-50"}
              isDarkMode={isDarkMode}
            />

            {/* Card 3: 10 Years of PYQs */}
            <FeatureCard 
              icon={<Calendar size={24} className={isDarkMode ? "text-gray-300" : "text-gray-600"} />}
              title="10 Years of PYQs"
              description="Complete archive of CBSE Board papers from 2014 to 2024 — organized neatly by year, subject, and chapter for easy navigation."
              iconBg={isDarkMode ? "bg-[#064E3B]/30" : "bg-emerald-50"}
              badge="July 17"
              isDarkMode={isDarkMode}
            />

            {/* Card 4: Trend Analysis */}
            <FeatureCard 
              icon={<BarChart3 size={24} className={isDarkMode ? "text-gray-300" : "text-gray-600"} />}
              title="Trend Analysis"
              description="Discover which topics appear most often, mark high-weightage chapters, and focus your prep where it matters most."
              iconBg={isDarkMode ? "bg-[#4C1D95]/30" : "bg-purple-50"}
              isDarkMode={isDarkMode}
            />

            {/* Card 5: Practice Mode */}
            <FeatureCard 
              icon={<Target size={24} className={isDarkMode ? "text-gray-300" : "text-gray-600"} />}
              title="Practice Mode"
              description="Solve questions in timed practice sessions, track your accuracy, and revisit your weak spots with smart recommendations."
              iconBg={isDarkMode ? "bg-[#7F1D1D]/30" : "bg-red-50"}
              isDarkMode={isDarkMode}
            />

            {/* Card 6: Save & Revisit */}
            <FeatureCard 
              icon={<Bookmark size={24} className={isDarkMode ? "text-gray-300" : "text-gray-600"} />}
              title="Save & Revisit"
              description="Bookmark tricky questions, add your own notes, and build a personalized revision list that grows with your study sessions."
              iconBg={isDarkMode ? "bg-[#78350F]/30" : "bg-orange-50"}
              isDarkMode={isDarkMode}
            />

            {/* Special Card: Powered by Next-Gen AI */}
            <div className={`md:col-span-2 relative overflow-hidden rounded-2xl border p-8 sm:p-10 group transition-colors ${isDarkMode ? 'bg-[#111827] border-white/5 hover:border-white/10' : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm'}`}>
              <div className={`absolute inset-0 ${isDarkMode ? 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#111827] to-[#111827]' : 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white'}`}></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="flex-shrink-0">
                  <div className={`h-24 w-24 rounded-2xl border flex items-center justify-center shadow-2xl ${isDarkMode ? 'bg-[#1E293B] border-white/5 shadow-emerald-900/20' : 'bg-white border-gray-100 shadow-emerald-100'}`}>
                    <Brain size={48} className="text-pink-400" />
                  </div>
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h3 className={`text-2xl font-serif font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Powered by Next-Gen AI</h3>
                  <p className={`leading-relaxed mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Our AI engine understands CBSE-specific syllabus and marking schemes, giving you answers that are accurate, curriculum-aligned, and truly helpful for board exam prep.
                  </p>
                  
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold tracking-wider uppercase ${isDarkMode ? 'bg-emerald-900/20 border-emerald-500/20 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`}>
                    <span className="text-amber-400">⚡</span> Instant · Accurate · CBSE-Aligned
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, iconBg, badge, isDarkMode }: { icon: React.ReactNode, title: string, description: string, iconBg: string, badge?: string, isDarkMode: boolean }) => (
  <div className={`group relative p-8 rounded-2xl border transition-all ${isDarkMode ? 'bg-[#111827] border-white/5 hover:border-white/10 hover:bg-[#131B2E]' : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm'}`}>
    <div className={`h-12 w-12 rounded-xl ${iconBg} flex items-center justify-center mb-6 border ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
      {badge ? (
        <div className="relative w-full h-full flex items-center justify-center">
           {/* Custom Calendar Look */}
           <div className="flex flex-col items-center justify-center pt-1">
             <span className="text-[6px] uppercase text-red-400 font-bold leading-none">July</span>
             <span className={`text-sm font-bold leading-none ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>17</span>
           </div>
        </div>
      ) : icon}
    </div>
    <h3 className={`text-xl font-serif font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
      {description}
    </p>
  </div>
);

export default HomePage;

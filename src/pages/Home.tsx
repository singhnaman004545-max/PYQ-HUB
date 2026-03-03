import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, ArrowRight, CheckCircle, Sun, Moon, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';

export default function Home() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className={cn("min-h-screen transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-white text-gray-900")}>
      {/* Header */}
      <header className={cn("fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors", isDarkMode ? "bg-[#09090b]/80 border-white/10" : "bg-white/80 border-gray-100")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className={cn("text-xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>Padhify AI</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className={cn("p-2 rounded-full border transition-colors", isDarkMode ? "border-white/10 hover:bg-white/10 text-gray-300" : "border-gray-200 hover:bg-gray-100 text-gray-600")}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link 
              to="/login"
              className={cn("flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors", isDarkMode ? "bg-white text-black hover:bg-gray-200" : "bg-gray-900 text-white hover:bg-gray-800")}
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-32">
        <div className={cn("absolute inset-0 -z-10", isDarkMode ? "bg-gradient-to-br from-indigo-950/20 to-[#09090b]" : "bg-gradient-to-br from-indigo-50 to-white")} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className={cn("inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8", isDarkMode ? "bg-indigo-500/10 text-indigo-300" : "bg-indigo-100 text-indigo-700")}>
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2"></span>
              Updated for 2024-25 Session
            </div>
            <h1 className={cn("text-5xl md:text-7xl font-bold tracking-tight mb-6", isDarkMode ? "text-white" : "text-gray-900")}>
              Master your <span className="text-indigo-500">Board Exams</span>
            </h1>
            <p className={cn("text-xl max-w-2xl mx-auto mb-10", isDarkMode ? "text-gray-400" : "text-gray-600")}>
              Access 10 years of CBSE Class 10 & 12 Previous Year Questions (PYQs). 
              Get instant AI-powered explanations for any question.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/class/10" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20"
              >
                Class 10 PYQs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/class/12" 
                className={cn("inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-xl border transition-colors shadow-sm", isDarkMode ? "bg-[#151518] border-white/10 text-indigo-300 hover:bg-white/5" : "bg-white border-indigo-100 text-indigo-700 hover:bg-indigo-50")}
              >
                Class 12 PYQs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className={cn("py-24", isDarkMode ? "bg-[#09090b]" : "bg-white")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={<BookOpen className="h-8 w-8 text-indigo-500" />}
              title="10 Years of Data"
              description="Comprehensive collection of past year papers organized by year, subject, and set."
              isDarkMode={isDarkMode}
            />
            <FeatureCard 
              icon={<GraduationCap className="h-8 w-8 text-indigo-500" />}
              title="AI Explanations"
              description="Stuck on a question? Get instant, step-by-step explanations powered by advanced AI."
              isDarkMode={isDarkMode}
            />
            <FeatureCard 
              icon={<CheckCircle className="h-8 w-8 text-indigo-500" />}
              title="Real & Authentic"
              description="Questions sourced from actual CBSE board papers to ensure you practice the right material."
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={cn("border-t py-12", isDarkMode ? "bg-[#09090b] border-white/10" : "bg-gray-50 border-gray-200")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className={cn("text-xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>Padhify AI</h2>
            <p className="text-sm text-gray-500 mt-2">Making education accessible and intelligent.</p>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Contact</a>
          </div>
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} Padhify AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, isDarkMode }: { icon: React.ReactNode, title: string, description: string, isDarkMode: boolean }) {
  return (
    <div className={cn("p-8 rounded-2xl border transition-shadow hover:shadow-md", isDarkMode ? "bg-[#151518] border-white/5" : "bg-gray-50 border-gray-100")}>
      <div className={cn("mb-4 w-16 h-16 rounded-xl flex items-center justify-center shadow-sm border", isDarkMode ? "bg-[#09090b] border-white/5" : "bg-white border-gray-100")}>
        {icon}
      </div>
      <h3 className={cn("text-xl font-bold mb-3", isDarkMode ? "text-white" : "text-gray-900")}>{title}</h3>
      <p className={cn("leading-relaxed", isDarkMode ? "text-gray-400" : "text-gray-600")}>{description}</p>
    </div>
  );
}

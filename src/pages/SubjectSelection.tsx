import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SUBJECTS } from '../data/papers';
import { ChevronRight, Book, Search, ArrowLeft, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';

const STREAM_SUBJECTS: Record<string, string[]> = {
  'PCM': ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science'],
  'PCB': ['Physics', 'Chemistry', 'Biology', 'English', 'Computer Science'],
  'PCMB': ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English'],
  'Commerce': ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
  'Arts': ['History', 'Geography', 'Political Science', 'English', 'Economics']
};

export default function SubjectSelection() {
  const { classId, streamId } = useParams<{ classId: string; streamId?: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const { isDarkMode, toggleTheme } = useTheme();
  
  let allSubjects = SUBJECTS[classId as keyof typeof SUBJECTS] || [];
  
  if (streamId && STREAM_SUBJECTS[streamId]) {
    allSubjects = STREAM_SUBJECTS[streamId];
  }

  const subjects = allSubjects.filter(sub => 
    sub.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={cn("min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <Link 
              to={streamId ? `/class/${classId}/stream/${streamId}` : "/pyq-selection"} 
              className={cn("font-medium flex items-center transition-colors", isDarkMode ? "text-indigo-400 hover:text-indigo-300" : "text-indigo-600 hover:text-indigo-800")}
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back
            </Link>
            <button 
              onClick={toggleTheme}
              className={cn("p-2 rounded-full border transition-colors", isDarkMode ? "border-white/10 hover:bg-white/10" : "border-gray-200 hover:bg-gray-100")}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className={cn("text-3xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
                Class {classId} {streamId ? `(${streamId})` : ''} Subjects
              </h1>
              <p className={cn("mt-2", isDarkMode ? "text-gray-400" : "text-gray-600")}>Select a subject to view past year papers.</p>
            </div>
            <div className="relative">
              <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5", isDarkMode ? "text-gray-500" : "text-gray-400")} />
              <input
                type="text"
                placeholder="Search subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "pl-10 pr-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64 transition-colors",
                  isDarkMode ? "bg-[#151518] border-white/10 text-white placeholder:text-gray-600" : "bg-white border-gray-200 text-gray-900 placeholder:text-gray-400"
                )}
              />
            </div>
          </div>
        </div>

        {subjects.length === 0 ? (
          <div className="text-center py-12">
            <p className={cn(isDarkMode ? "text-gray-500" : "text-gray-500")}>No subjects found matching "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link 
                  to={`/class/${classId}/subject/${subject}`}
                  className={cn(
                    "block rounded-xl p-6 shadow-sm border transition-all group",
                    isDarkMode ? "bg-[#151518] border-white/5 hover:border-indigo-500/30 hover:bg-[#1a1a1e]" : "bg-white border-gray-100 hover:shadow-md hover:border-indigo-200"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center transition-colors",
                      isDarkMode ? "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white" : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                    )}>
                      <Book className="h-6 w-6" />
                    </div>
                    <ChevronRight className={cn("h-5 w-5 transition-colors", isDarkMode ? "text-gray-600 group-hover:text-indigo-400" : "text-gray-400 group-hover:text-indigo-600")} />
                  </div>
                  <h3 className={cn("text-xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>{subject}</h3>
                  <p className={cn("text-sm mt-1", isDarkMode ? "text-gray-500" : "text-gray-500")}>View 10 Years PYQs</p>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

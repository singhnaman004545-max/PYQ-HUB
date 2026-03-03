import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { YEARS, PAPERS } from '../data/papers';
import { FileText, Calendar, ArrowLeft, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';

export default function YearSelection() {
  const { classId, subject } = useParams<{ classId: string; subject: string }>();
  const { isDarkMode, toggleTheme } = useTheme();

  // In a real app, we would filter available years based on data. 
  // For now, we show all years, but highlight ones with data.
  
  const getAvailablePapers = (year: number) => {
    return PAPERS.filter(p => 
      p.classLevel === classId && 
      p.subject === subject && 
      p.year === year
    );
  };

  return (
    <div className={cn("min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <Link 
              to={`/class/${classId}`} 
              className={cn("font-medium flex items-center transition-colors", isDarkMode ? "text-indigo-400 hover:text-indigo-300" : "text-indigo-600 hover:text-indigo-800")}
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Subjects
            </Link>
            <button 
              onClick={toggleTheme}
              className={cn("p-2 rounded-full border transition-colors", isDarkMode ? "border-white/10 hover:bg-white/10" : "border-gray-200 hover:bg-gray-100")}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          
          <h1 className={cn("text-3xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>
            Class {classId} {subject}
          </h1>
          <p className={cn("mt-2", isDarkMode ? "text-gray-400" : "text-gray-600")}>Select a year to view question papers.</p>
        </div>

        <div className="space-y-6">
          {YEARS.map((year, index) => {
            const papers = getAvailablePapers(year);
            const hasData = papers.length > 0;

            return (
              <motion.div
                key={year}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "rounded-xl shadow-sm border overflow-hidden",
                  isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-100"
                )}
              >
                <div className={cn("p-6 border-b flex items-center justify-between", isDarkMode ? "border-white/5" : "border-gray-50")}>
                  <div className="flex items-center gap-3">
                    <Calendar className={cn("h-5 w-5", isDarkMode ? "text-gray-500" : "text-gray-400")} />
                    <h2 className={cn("text-xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>{year}</h2>
                  </div>
                  {!hasData && (
                    <span className={cn("text-xs font-medium px-2 py-1 rounded-full", isDarkMode ? "bg-white/5 text-gray-500" : "bg-gray-100 text-gray-500")}>
                      Coming Soon
                    </span>
                  )}
                </div>
                
                {hasData && (
                  <div className={cn("p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", isDarkMode ? "bg-[#09090b]/50" : "bg-gray-50/50")}>
                    {papers.map(paper => {
                      const isComingSoon = paper.questions.length === 0;
                      
                      if (isComingSoon) {
                        return (
                          <div
                            key={paper.id}
                            className={cn(
                              "flex items-center p-4 rounded-lg border opacity-70 cursor-not-allowed",
                              isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-200"
                            )}
                          >
                            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mr-3", isDarkMode ? "bg-white/5 text-gray-500" : "bg-gray-100 text-gray-400")}>
                              <FileText className="h-5 w-5" />
                            </div>
                            <div>
                              <p className={cn("font-semibold", isDarkMode ? "text-white" : "text-gray-900")}>{paper.set}</p>
                              <p className="text-xs text-orange-500 font-medium">Coming Soon</p>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <Link
                          key={paper.id}
                          to={`/paper/${paper.id}`}
                          className={cn(
                            "flex items-center p-4 rounded-lg border transition-all group",
                            isDarkMode ? "bg-[#151518] border-white/5 hover:border-indigo-500/30 hover:bg-[#1a1a1e]" : "bg-white border-gray-200 hover:border-indigo-300 hover:shadow-sm"
                          )}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center mr-3 transition-colors",
                            isDarkMode ? "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white" : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                          )}>
                            <FileText className="h-5 w-5" />
                          </div>
                          <div>
                            <p className={cn("font-semibold", isDarkMode ? "text-white" : "text-gray-900")}>{paper.set}</p>
                            <p className={cn("text-xs", isDarkMode ? "text-gray-500" : "text-gray-500")}>View Paper</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

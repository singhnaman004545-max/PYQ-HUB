import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PAPERS, QuestionCategory } from '../data/papers';
import { explainQuestion, askDoubt } from '../services/gemini';
import { Sparkles, ArrowLeft, BookOpen, X, Filter, Send, MessageSquare, Sun, Moon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css'; // Import KaTeX styles
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

const CATEGORIES: { label: string; value: QuestionCategory | 'All' }[] = [
  { label: 'All Questions', value: 'All' },
  { label: 'MCQ (1 Mark)', value: 'MCQ' },
  { label: 'Assertion-Reason (1 Mark)', value: 'Assertion-Reason' },
  { label: 'Short Answer (2-3 Marks)', value: 'Short Answer' },
  { label: 'Competency Based', value: 'Competency Based' },
  { label: 'Long Answer (4-5 Marks)', value: 'Long Answer' },
];

interface Doubt {
  question: string;
  answer: string;
}

export default function PaperView() {
  const { paperId } = useParams<{ paperId: string }>();
  const paper = PAPERS.find(p => p.id === paperId);
  const { isDarkMode, toggleTheme } = useTheme();
  
  const [explainingId, setExplainingId] = useState<string | null>(null);
  const [explanations, setExplanations] = useState<Record<string, string>>({});
  const [activeExplanation, setActiveExplanation] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'All'>('All');
  const [visibleAnswers, setVisibleAnswers] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  // Doubt Chat State
  const [doubtInput, setDoubtInput] = useState('');
  const [isDoubtLoading, setIsDoubtLoading] = useState(false);
  const [doubtHistory, setDoubtHistory] = useState<Record<string, Doubt[]>>({});
  
  // View Mode State
  const [viewMode, setViewMode] = useState<'explanation' | 'doubt'>('explanation');

  if (!paper) {
    return (
      <div className={cn("min-h-screen flex items-center justify-center transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
        <div className="text-center">
          <h2 className="text-2xl font-bold">Paper not found</h2>
          <Link to="/" className="text-indigo-600 hover:underline mt-4 block">Go Home</Link>
        </div>
      </div>
    );
  }

  const filteredQuestions = selectedCategory === 'All' 
    ? paper.questions 
    : paper.questions.filter(q => q.category === selectedCategory);

  const handleExplain = async (questionId: string, text: string) => {
    setActiveExplanation(questionId);
    setViewMode('explanation');
    setError(null);
    
    if (explanations[questionId]) {
      return;
    }

    setExplainingId(questionId);
    try {
      const explanation = await explainQuestion(text, paper.subject, paper.classLevel);
      setExplanations(prev => ({ ...prev, [questionId]: explanation }));
    } catch (err) {
      console.error("Failed to explain question:", err);
      setError("We couldn't generate an explanation at this moment. Please try again later.");
    } finally {
      setExplainingId(null);
    }
  };

  const handleOpenDoubt = (questionId: string) => {
    setActiveExplanation(questionId);
    setViewMode('doubt');
    setError(null);
  };

  const handleAskDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtInput.trim() || !activeExplanation || isDoubtLoading) return;

    const currentQuestionId = activeExplanation;
    const currentQuestion = paper.questions.find(q => q.id === currentQuestionId);
    const currentExplanation = explanations[currentQuestionId]; // Might be undefined

    if (!currentQuestion) return;

    setIsDoubtLoading(true);
    const userDoubt = doubtInput;
    setDoubtInput(''); // Clear input immediately

    try {
      const answer = await askDoubt(
        currentQuestion.text,
        currentExplanation,
        userDoubt,
        paper.subject,
        paper.classLevel
      );

      setDoubtHistory(prev => ({
        ...prev,
        [currentQuestionId]: [
          ...(prev[currentQuestionId] || []),
          { question: userDoubt, answer }
        ]
      }));
    } catch (err) {
      console.error("Failed to answer doubt:", err);
      // Optionally handle error in UI
      alert("Failed to get an answer. Please try again.");
    } finally {
      setIsDoubtLoading(false);
    }
  };

  const toggleAnswer = (questionId: string) => {
    setVisibleAnswers(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  return (
    <div className={cn("min-h-screen pb-20 transition-colors duration-300", isDarkMode ? "bg-[#09090b] text-white" : "bg-gray-50 text-gray-900")}>
      {/* Header */}
      <header className={cn("border-b sticky top-0 z-10 transition-colors duration-300", isDarkMode ? "bg-[#09090b] border-white/10" : "bg-white border-gray-200")}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link 
              to={`/class/${paper.classLevel}/subject/${paper.subject}`}
              className={cn("p-1.5 rounded-full transition-colors", isDarkMode ? "hover:bg-white/10 text-gray-300" : "hover:bg-gray-100 text-gray-600")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className={cn("text-base font-bold leading-tight", isDarkMode ? "text-white" : "text-gray-900")}>
                Class {paper.classLevel} {paper.subject}
              </h1>
              <p className={cn("text-[10px]", isDarkMode ? "text-gray-400" : "text-gray-500")}>{paper.year} • {paper.set}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className={cn("p-1.5 rounded-full border transition-colors", isDarkMode ? "border-white/10 hover:bg-white/10 text-gray-300" : "border-gray-200 hover:bg-gray-100 text-gray-600")}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => alert("Downloading PDF... (This is a demo feature)")}
              className={cn("hidden sm:flex items-center px-3 py-1.5 text-xs font-medium rounded-md transition-colors", isDarkMode ? "bg-white text-black hover:bg-gray-200" : "bg-gray-900 text-white hover:bg-gray-800")}
            >
              <BookOpen className="h-3.5 w-3.5 mr-1.5" />
              Download PDF
            </button>
          </div>
        </div>
        
        {/* Category Filter Bar */}
        <div className={cn("border-t overflow-x-auto", isDarkMode ? "border-white/5 bg-[#09090b]" : "border-gray-100 bg-white")}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 py-2">
              <Filter className={cn("h-3.5 w-3.5 flex-shrink-0", isDarkMode ? "text-gray-500" : "text-gray-400")} />
              <div className="flex gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={cn(
                      "px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors",
                      selectedCategory === cat.value
                        ? (isDarkMode ? "bg-indigo-500/20 text-indigo-300" : "bg-indigo-100 text-indigo-700")
                        : (isDarkMode ? "bg-white/5 text-gray-400 hover:bg-white/10" : "bg-gray-50 text-gray-600 hover:bg-gray-100")
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className={cn("text-center py-12 text-sm", isDarkMode ? "text-gray-500" : "text-gray-500")}>
              No questions found in this category.
            </div>
          ) : (
            filteredQuestions.map((q) => (
              <div 
                key={q.id} 
                className={cn(
                  "rounded-lg shadow-sm border p-4 transition-all hover:shadow-md",
                  isDarkMode ? "bg-[#151518] border-white/5" : "bg-white border-gray-100"
                )}
              >
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div className="flex gap-3">
                    <span className={cn(
                      "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5",
                      isDarkMode ? "bg-white/10 text-gray-300" : "bg-gray-100 text-gray-600"
                    )}>
                      {q.number}
                    </span>
                    <div className={cn("text-sm font-medium leading-relaxed", isDarkMode ? "text-gray-200" : "text-gray-900")}>
                      {q.text}
                      {q.options && (
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((option, idx) => (
                            <div key={idx} className={cn(
                              "text-xs px-3 py-2 rounded border",
                              isDarkMode ? "border-white/10 bg-white/5 text-gray-300" : "border-gray-100 bg-gray-50/50 text-gray-700"
                            )}>
                              <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>
                              {option}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={cn(
                      "flex-shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded",
                      isDarkMode ? "bg-white/10 text-gray-400" : "bg-gray-100 text-gray-500"
                    )}>
                      {q.marks} Marks
                    </span>
                    <span className={cn(
                      "flex-shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded",
                      isDarkMode ? "bg-indigo-500/10 text-indigo-300" : "bg-indigo-50 text-indigo-600"
                    )}>
                      {q.category}
                    </span>
                  </div>
                </div>

                {visibleAnswers[q.id] && (
                  <div className={cn(
                    "mb-3 ml-9 p-3 border rounded-md text-sm animate-in fade-in slide-in-from-top-2 duration-200",
                    isDarkMode ? "bg-emerald-900/20 border-emerald-500/20 text-emerald-200" : "bg-green-50/50 border-green-100 text-gray-800"
                  )}>
                    <span className={cn("font-semibold", isDarkMode ? "text-emerald-400" : "text-green-800")}>Answer: </span>
                    {q.answer}
                  </div>
                )}

                <div className="flex justify-end mt-2 gap-2">
                  <button
                    onClick={() => toggleAnswer(q.id)}
                    className={cn(
                      "inline-flex items-center px-3 py-1.5 rounded-md border transition-colors font-medium text-xs shadow-sm",
                      isDarkMode ? "bg-[#151518] border-white/10 text-gray-300 hover:bg-white/5" : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                    )}
                  >
                    {visibleAnswers[q.id] ? 'Hide Answer' : 'Show Answer'}
                  </button>
                  <button
                    onClick={() => handleOpenDoubt(q.id)}
                    className={cn(
                      "inline-flex items-center px-3 py-1.5 rounded-md border transition-colors font-medium text-xs shadow-sm",
                      isDarkMode ? "bg-[#151518] border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10" : "bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                    )}
                  >
                    <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
                    Ask Doubt
                  </button>
                  <button
                    onClick={() => handleExplain(q.id, q.text)}
                    className={cn(
                      "inline-flex items-center px-3 py-1.5 rounded-md transition-colors font-medium text-xs",
                      isDarkMode ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                    )}
                  >
                    <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                    Explain with AI
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Explanation Modal/Slide-over */}
      <AnimatePresence>
        {activeExplanation && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveExplanation(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-white w-full max-w-2xl max-h-[85vh] rounded-t-xl sm:rounded-xl shadow-2xl overflow-hidden flex flex-col text-gray-900"
            >
              <div className="flex items-center justify-between p-3 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
                  {viewMode === 'explanation' ? (
                    <>
                      <Sparkles className="h-4 w-4" />
                      AI Explanation
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-4 w-4" />
                      Ask a Doubt
                    </>
                  )}
                </div>
                <button 
                  onClick={() => setActiveExplanation(null)}
                  className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X className="h-4 w-4 text-gray-500" />
                </button>
              </div>
              
              <div className="p-5 overflow-y-auto min-h-[300px] flex-1">
                {/* Question Text for Context (Always visible in Doubt Mode, or if Explanation fails) */}
                {viewMode === 'doubt' && (
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Question</h4>
                    <p className="text-sm text-gray-900 font-medium">
                      {paper.questions.find(q => q.id === activeExplanation)?.text}
                    </p>
                  </div>
                )}

                {viewMode === 'explanation' && (
                  <>
                    {error ? (
                      <div className="flex flex-col items-center justify-center h-full py-12 space-y-4 text-center">
                        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                          <X className="h-6 w-6 text-red-500" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Explanation Failed</h3>
                        <p className="text-sm text-gray-500 max-w-xs mx-auto">
                          {error}
                        </p>
                        <button
                          onClick={() => {
                            const q = paper.questions.find(q => q.id === activeExplanation);
                            if (q) handleExplain(q.id, q.text);
                          }}
                          className="mt-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors"
                        >
                          Try Again
                        </button>
                      </div>
                    ) : explanations[activeExplanation] ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="prose prose-indigo prose-sm max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-900 prose-li:text-gray-900 prose-strong:text-indigo-700 prose-strong:font-semibold text-gray-900"
                      >
                        <ReactMarkdown 
                          remarkPlugins={[remarkMath]} 
                          rehypePlugins={[rehypeKatex]}
                        >
                          {explanations[activeExplanation]}
                        </ReactMarkdown>
                      </motion.div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full py-12 space-y-6">
                        <div className="relative">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600"
                          />
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <Sparkles className="h-5 w-5 text-indigo-600" />
                          </motion.div>
                        </div>
                        
                        <div className="w-full max-w-md space-y-3">
                          <div className="h-3 bg-gray-100 rounded w-3/4 mx-auto animate-pulse" />
                          <div className="h-3 bg-gray-100 rounded w-1/2 mx-auto animate-pulse" />
                          <div className="h-3 bg-gray-100 rounded w-5/6 mx-auto animate-pulse" />
                        </div>
                        
                        <p className="text-xs text-gray-500 font-medium animate-pulse">
                          Analyzing question and generating step-by-step solution...
                        </p>
                      </div>
                    )}
                  </>
                )}

                {/* Doubt History - Visible in both modes if there is history, or just in doubt mode */}
                {/* In Doubt Mode, we show history prominently. In Explanation mode, it's at the bottom. */}
                {doubtHistory[activeExplanation] && doubtHistory[activeExplanation].length > 0 && (
                  <div className={cn(
                    "space-y-6",
                    viewMode === 'explanation' ? "mt-8 border-t border-gray-100 pt-6" : ""
                  )}>
                    {viewMode === 'explanation' && (
                      <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-indigo-600" />
                        Your Doubts
                      </h4>
                    )}
                    
                    {doubtHistory[activeExplanation].map((doubt, idx) => (
                      <div key={idx} className="space-y-3">
                        <div className="flex justify-end">
                          <div className="bg-indigo-50 text-indigo-900 text-sm px-4 py-2 rounded-2xl rounded-tr-none max-w-[85%] border border-indigo-100">
                            {doubt.question}
                          </div>
                        </div>
                        <div className="flex justify-start">
                          <div className="bg-gray-50 text-gray-900 text-sm px-4 py-2 rounded-2xl rounded-tl-none max-w-[90%] prose prose-sm prose-indigo border border-gray-100">
                            <ReactMarkdown 
                              remarkPlugins={[remarkMath]} 
                              rehypePlugins={[rehypeKatex]}
                            >
                              {doubt.answer}
                            </ReactMarkdown>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Empty State for Doubt Mode */}
                {viewMode === 'doubt' && (!doubtHistory[activeExplanation] || doubtHistory[activeExplanation].length === 0) && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-3">
                      <MessageSquare className="h-6 w-6 text-indigo-400" />
                    </div>
                    <p className="text-sm text-gray-500">
                      No doubts yet. Ask anything about this question!
                    </p>
                  </div>
                )}
              </div>
              
              {/* Doubt Input Area - Visible in Doubt Mode OR (Explanation Mode AND Explanation Loaded) */}
              {(viewMode === 'doubt' || (viewMode === 'explanation' && explanations[activeExplanation!] && !error)) && (
                <div className="p-4 border-t border-gray-100 bg-white">
                  <form onSubmit={handleAskDoubt} className="relative flex gap-2">
                    <input
                      type="text"
                      value={doubtInput}
                      onChange={(e) => setDoubtInput(e.target.value)}
                      placeholder={viewMode === 'doubt' ? "Type your doubt here..." : "Ask a doubt about this explanation..."}
                      className="flex-1 pl-4 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      disabled={isDoubtLoading}
                      autoFocus={viewMode === 'doubt'}
                    />
                    <button
                      type="submit"
                      disabled={!doubtInput.trim() || isDoubtLoading}
                      className="flex-shrink-0 p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                    >
                      {isDoubtLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <Send className="h-5 w-5" />
                      )}
                    </button>
                  </form>
                </div>
              )}
              
              <div className="p-3 border-t border-gray-100 bg-gray-50 text-[10px] text-center text-gray-500">
                AI-generated content. Verify with standard textbooks.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

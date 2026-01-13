import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Loader2, ArrowRight, Library, Search, ChevronRight } from 'lucide-react';
import { generateSkillFromPrompt } from '../services/geminiService';
import { SkillData } from '../types';
import { searchLibrary } from '../data/skillLibrary';
import { useLanguage } from '../contexts/LanguageContext';

interface AIBuilderProps {
  onGenerate: (data: Partial<SkillData>) => void;
}

const AIBuilder: React.FC<AIBuilderProps> = ({ onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<SkillData[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { t } = useLanguage();
  
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Handle outside click to close suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPrompt(val);
    if (val.length >= 2) {
      const results = searchLibrary(val);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const loadFromLibrary = (skill: SkillData) => {
    onGenerate(skill);
    setPrompt('');
    setShowSuggestions(false);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    // Check if exact match exists in library to save AI tokens, otherwise generate
    const exactMatch = suggestions.find(s => s.name === prompt.trim() || s.name === prompt.trim().toLowerCase().replace(/\s+/g, '-'));
    if (exactMatch) {
        loadFromLibrary(exactMatch);
        return;
    }

    setLoading(true);
    setError(null);
    setShowSuggestions(false);
    
    try {
      const result = await generateSkillFromPrompt(prompt);
      onGenerate(result);
      setPrompt(''); // Clear input on success
    } catch (err) {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-indigo-50 border-b border-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-900/50 p-6 relative z-20 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
            <Sparkles size={20} className="text-amber-500 dark:text-amber-400" />
            <h2 className="font-semibold text-lg">{t.aiBuilderTitle}</h2>
          </div>
          <a 
            href="https://www.aitmpl.com/skills" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs flex items-center gap-1 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors"
          >
            <Library size={14} />
            {t.browseLibrary}
          </a>
        </div>
        
        <div className="relative" ref={wrapperRef}>
          <form onSubmit={handleSubmit} className="relative">
            <div className="absolute left-4 top-4 text-slate-400 dark:text-slate-500">
               {loading ? <Loader2 size={20} className="animate-spin text-indigo-500" /> : <Search size={20} />}
            </div>
            <input
              type="text"
              value={prompt}
              onChange={handleInputChange}
              onFocus={() => { if(suggestions.length > 0) setShowSuggestions(true); }}
              disabled={loading}
              placeholder={t.searchPlaceholder}
              className="w-full bg-white border border-slate-200 dark:bg-slate-900/80 dark:border-slate-700/50 rounded-lg pl-12 pr-14 py-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 shadow-xl shadow-indigo-100/20 dark:shadow-black/20 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-3 rounded-md flex items-center justify-center transition-colors"
              title={t.generate}
            >
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Library Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-indigo-600 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                <Library size={12} />
                {t.foundInLibrary}
              </div>
              <ul>
                {suggestions.map((skill) => (
                  <li key={skill.name}>
                    <button
                      onClick={() => loadFromLibrary(skill)}
                      className="w-full text-left px-4 py-3 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-200">{skill.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{skill.description}</div>
                      </div>
                      <ChevronRight size={16} className="text-slate-400 dark:text-slate-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 text-center">
                {t.notFoundTip}
              </div>
            </div>
          )}
        </div>
        
        {error && (
            <div className="mt-2 text-red-500 dark:text-red-400 text-xs text-center">{error}</div>
        )}
        
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 text-center">
          {t.poweredBy}
        </p>
      </div>
    </div>
  );
};

export default AIBuilder;
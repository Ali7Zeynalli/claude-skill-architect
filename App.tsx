import React, { useState } from 'react';
import { SkillData, INITIAL_SKILL_DATA } from './types';
import SkillEditor from './components/SkillEditor';
import SkillPreview from './components/SkillPreview';
import AIBuilder from './components/AIBuilder';
import { Bot, BookOpen, Globe, Moon, Sun } from 'lucide-react';
import { LanguageProvider, useLanguage, Language } from './contexts/LanguageContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

function MainLayout() {
  const [skillData, setSkillData] = useState<SkillData>(INITIAL_SKILL_DATA);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const handleAIGenerated = (partialData: Partial<SkillData>) => {
    setSkillData(prev => ({
      ...prev,
      ...partialData,
      // Ensure we keep existing defaults if AI omits optional fields
      allowedTools: partialData.allowedTools || prev.allowedTools,
      userInvocable: partialData.userInvocable !== undefined ? partialData.userInvocable : prev.userInvocable
    }));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50 dark:text-slate-100 dark:bg-slate-950 transition-colors duration-300">
      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 flex items-center px-6 justify-between shrink-0 transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <h1 className="font-bold text-lg tracking-tight">Claude <span className="text-indigo-600 dark:text-indigo-400">Skill Architect</span></h1>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-700 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-700">
             <Globe size={14} className="text-slate-500 dark:text-slate-400"/>
             <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-xs text-slate-700 dark:text-slate-300 outline-none cursor-pointer uppercase font-semibold"
             >
                <option value="en">EN</option>
                <option value="az">AZ</option>
                <option value="tr">TR</option>
                <option value="ru">RU</option>
                <option value="de">DE</option>
             </select>
          </div>

          <a 
            href="https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview" 
            target="_blank" 
            rel="noreferrer"
            className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <BookOpen size={14} />
            <span className="hidden sm:inline">{t.docs}</span>
          </a>
        </div>
      </header>

      {/* AI Builder Section */}
      <AIBuilder onGenerate={handleAIGenerated} />

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden flex-col md:flex-row">
        
        {/* Left: Editor */}
        <div className="w-full md:w-1/2 min-w-[350px] border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30">
          <SkillEditor data={skillData} onChange={setSkillData} />
        </div>

        {/* Right: Preview */}
        <div className="w-full md:w-1/2 min-w-[350px] bg-slate-50 dark:bg-slate-950">
          <SkillPreview data={skillData} />
        </div>

      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MainLayout />
      </LanguageProvider>
    </ThemeProvider>
  );
}
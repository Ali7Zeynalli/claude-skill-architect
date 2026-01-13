import React from 'react';
import { SkillData, TOOL_CATEGORIES } from '../types';
import { Info, Terminal, Settings2, Laptop } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SkillEditorProps {
  data: SkillData;
  onChange: (data: SkillData) => void;
}

const SkillEditor: React.FC<SkillEditorProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const handleChange = (field: keyof SkillData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleToolToggle = (tool: string) => {
    const tools = data.allowedTools.includes(tool)
      ? data.allowedTools.filter((t) => t !== tool)
      : [...data.allowedTools, tool];
    handleChange('allowedTools', tools);
  };

  const inputClass = "w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-2 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-colors";
  const labelClass = "block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1";

  const getPlaceholderName = () => {
    switch(data.platform) {
        case 'cursor': return '.cursorrules';
        case 'github-copilot': return 'copilot-instructions.md';
        case 'aider': return 'CONVENTIONS.md';
        case 'antigravity': return 'rules.md';
        case 'claude-cli': return 'my-skill.md'; // Updated to show markdown file
        default: return 'skill-name';
    }
  }

  const renderToolGroup = (title: string, tools: string[]) => (
    <div className="mb-3 last:mb-0">
      <h4 className="text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-wider">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {tools.map((tool) => (
          <button
            key={tool}
            onClick={() => handleToolToggle(tool)}
            className={`px-3 py-1 text-xs rounded-md border transition-all ${
              data.allowedTools.includes(tool)
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-white dark:hover:bg-slate-750'
            }`}
          >
            {tool}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 p-6 h-full overflow-y-auto">
      
      {/* Metadata Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 border-b border-indigo-100 dark:border-indigo-900/30 pb-2">
          <Settings2 size={18} />
          <h2 className="font-semibold text-sm uppercase tracking-wider">{t.metadata}</h2>
        </div>

        <div>
          <label className={labelClass}>{t.skillName}</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value.toLowerCase().replace(/[^a-z0-9-._]/g, '-'))}
            className={`${inputClass} font-mono`}
            placeholder={getPlaceholderName()}
          />
        </div>

        <div>
          <label className={labelClass}>{t.targetPlatform}</label>
          <div className="relative">
            <Laptop size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={data.platform || 'claude-cli'}
              onChange={(e) => handleChange('platform', e.target.value)}
              className={`${inputClass} pl-9`}
            >
              <option value="claude-cli">Claude CLI / MCP (standard)</option>
              <option value="cursor">Cursor IDE (.cursorrules)</option>
              <option value="windsurf">Windsurf IDE (.windsurfrules)</option>
              <option value="vscode-cline">VS Code - Cline (.clinerules)</option>
              <option value="github-copilot">GitHub Copilot (.github/)</option>
              <option value="aider">Aider CLI (CONVENTIONS.md)</option>
              <option value="kiro">Kiro.dev IDE (.kirorules)</option>
              <option value="antigravity">Antigravity / Project IDX</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>{t.description}</label>
          <textarea
            value={data.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className={`${inputClass} h-24`}
            placeholder={t.descriptionPlaceholder}
          />
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{t.descriptionHint}</p>
        </div>
      </div>

      {/* Configuration Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 border-b border-indigo-100 dark:border-indigo-900/30 pb-2">
          <Terminal size={18} />
          <h2 className="font-semibold text-sm uppercase tracking-wider">{t.configuration}</h2>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">{t.allowedTools}</label>
          {renderToolGroup(t.toolCatFiles, TOOL_CATEGORIES.filesystem)}
          <div className="h-px bg-slate-200 dark:bg-slate-800 my-3"></div>
          {renderToolGroup(t.toolCatWeb, TOOL_CATEGORIES.web)}
          <div className="h-px bg-slate-200 dark:bg-slate-800 my-3"></div>
          {renderToolGroup(t.toolCatSystem, TOOL_CATEGORIES.system)}
        </div>

        {data.platform === 'claude-cli' && (
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={data.userInvocable}
                  onChange={(e) => handleChange('userInvocable', e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-indigo-500 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-600 dark:text-slate-300">{t.userInvocable}</span>
            </label>
          </div>
        )}

        {data.platform === 'claude-cli' && (
          <div className="grid grid-cols-2 gap-4">
              <div>
                  <label className={labelClass}>{t.context}</label>
                  <select 
                      value={data.context}
                      onChange={(e) => handleChange('context', e.target.value)}
                      className={inputClass}
                  >
                      <option value="standard">{t.standard}</option>
                      <option value="fork">{t.fork}</option>
                  </select>
              </div>
              {data.context === 'fork' && (
                  <div>
                  <label className={labelClass}>{t.agentType}</label>
                  <select 
                      value={data.agent || 'general-purpose'}
                      onChange={(e) => handleChange('agent', e.target.value)}
                      className={inputClass}
                  >
                      <option value="general-purpose">{t.generalPurpose}</option>
                      <option value="Explore">Explore</option>
                      <option value="Plan">Plan</option>
                      <option value="custom">{t.custom}</option>
                  </select>
              </div>
              )}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="space-y-4 flex-grow flex flex-col">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 border-b border-indigo-100 dark:border-indigo-900/30 pb-2">
          <Info size={18} />
          <h2 className="font-semibold text-sm uppercase tracking-wider">{t.instructions}</h2>
        </div>
        <textarea
          value={data.instructionContent}
          onChange={(e) => handleChange('instructionContent', e.target.value)}
          className="w-full flex-grow bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-3 text-sm text-slate-900 dark:text-slate-300 font-mono focus:ring-2 focus:ring-indigo-500 outline-none min-h-[300px]"
          placeholder={t.instructionsPlaceholder}
        />
      </div>

    </div>
  );
};

export default SkillEditor;
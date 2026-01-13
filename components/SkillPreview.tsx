import React from 'react';
import { SkillData } from '../types';
import { Download, Copy, Check, Terminal, Laptop, FileCode } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SkillPreviewProps {
  data: SkillData;
}

const SkillPreview: React.FC<SkillPreviewProps> = ({ data }) => {
  const [copied, setCopied] = React.useState(false);
  const { t } = useLanguage();

  const platform = data.platform || 'claude-cli';
  
  // Research-based file structure info
  const getFileInfo = () => {
    switch(platform) {
      case 'cursor': 
        return { 
          file: '.cursorrules', 
        };
      case 'windsurf': 
        return { 
          file: '.windsurfrules', 
        };
      case 'vscode-cline': 
        return { 
          file: '.clinerules', 
        };
      case 'kiro': 
        return { 
          file: '.kirorules', 
        };
      case 'aider': 
        return { 
          file: 'CONVENTIONS.md', 
        };
      case 'github-copilot': 
        return { 
          file: 'copilot-instructions.md', 
        };
      case 'antigravity': 
        return { 
          file: 'rules.md', 
        };
      default: 
        // Claude CLI
        return { 
          file: `${data.name || 'skill'}.md`, 
        };
    }
  };

  const { file } = getFileInfo();

  const generateYAML = () => {
    // Basic Metadata
    let yaml = `---\n`;
    yaml += `name: ${data.name}\n`;
    yaml += `description: ${data.description}\n`;
    
    // Platform-Specific Handling
    if (platform === 'claude-cli') {
      // Claude CLI / MCP requires specific 'allowed-tools' schema
      if (data.allowedTools.length > 0) {
        yaml += `allowed-tools:\n${data.allowedTools.map(t => `  - ${t}`).join('\n')}\n`;
      }
      
      if (!data.userInvocable) {
        yaml += `user-invocable: false\n`;
      }

      if (data.context === 'fork') {
          yaml += `context: fork\n`;
          if (data.agent) {
              yaml += `agent: ${data.agent}\n`;
          }
      }

      if (data.model) {
          yaml += `model: ${data.model}\n`;
      }
    } else {
      // IDEs (Cursor, Windsurf, etc.) read the file as context.
      // We provide 'tools' as a hint to the model, but not a strict schema.
      if (data.allowedTools.length > 0) {
        yaml += `tools: [${data.allowedTools.join(', ')}]\n`;
      }
      
      // Add platform hint
      yaml += `platform: ${platform}\n`;
    }

    yaml += `---\n\n`;
    return yaml;
  };

  const fullContent = generateYAML() + data.instructionContent;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([fullContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 transition-colors duration-300">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm sticky top-0 flex justify-between items-center transition-colors">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
            {platform === 'claude-cli' ? <Terminal size={16} /> : <Laptop size={16} />}
            {t.outputPreview}
        </h3>
        <div className="flex gap-2">
            <button 
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs transition-colors"
            >
                {copied ? <Check size={14} className="text-green-600 dark:text-green-400" /> : <Copy size={14} />}
                {copied ? t.copied : t.copy}
            </button>
            <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs transition-colors"
            >
                <Download size={14} />
                {t.download}
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Code Preview - Always Dark for Code Readability */}
        <div className="bg-slate-950 rounded-lg border border-slate-800 overflow-hidden shadow-lg flex flex-col h-full">
            <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 text-xs text-slate-400 font-mono flex items-center justify-between shrink-0">
                <span className="flex items-center gap-2">
                    <FileCode size={12} />
                    {file}
                </span>
                <span className="text-[10px] text-slate-600">YAML + Markdown</span>
            </div>
            <div className="overflow-auto flex-1 p-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap">
                    <code className="language-yaml">
                        <span className="text-indigo-400">---</span>
                        {'\n'}
                        <span className="text-sky-400">name</span>: <span className="text-amber-300">{data.name}</span>
                        {'\n'}
                        <span className="text-sky-400">description</span>: <span className="text-emerald-300">{data.description}</span>
                        {'\n'}
                        {/* Claude CLI Specifics */}
                        {platform === 'claude-cli' && data.allowedTools.length > 0 && (
                            <>
                            <span className="text-sky-400">allowed-tools</span>:
                            {'\n'}
                            {data.allowedTools.map(t => (
                                <span key={t}>  - <span className="text-amber-300">{t}</span>{'\n'}</span>
                            ))}
                            </>
                        )}
                        {platform === 'claude-cli' && !data.userInvocable && (
                            <><span className="text-sky-400">user-invocable</span>: <span className="text-pink-400">false</span>{'\n'}</>
                        )}
                        {platform === 'claude-cli' && data.context === 'fork' && (
                            <>
                            <span className="text-sky-400">context</span>: <span className="text-amber-300">fork</span>{'\n'}
                            {data.agent && <><span className="text-sky-400">agent</span>: <span className="text-amber-300">{data.agent}</span>{'\n'}</>}
                            </>
                        )}
                        {/* IDE General Specifics */}
                        {platform !== 'claude-cli' && data.allowedTools.length > 0 && (
                            <><span className="text-sky-400">tools</span>: [<span className="text-amber-300">{data.allowedTools.join(', ')}</span>]{'\n'}</>
                        )}
                        {platform !== 'claude-cli' && (
                            <><span className="text-sky-400">platform</span>: <span className="text-amber-300">{platform}</span>{'\n'}</>
                        )}
                        <span className="text-indigo-400">---</span>
                    </code>
                    {'\n\n'}
                    <code className="text-slate-300">
                        {data.instructionContent}
                    </code>
                </pre>
            </div>
        </div>

      </div>
    </div>
  );
};

export default SkillPreview;
export type Platform = 'claude-cli' | 'cursor' | 'vscode-cline' | 'windsurf' | 'kiro' | 'github-copilot' | 'aider' | 'antigravity';

export interface SkillData {
  name: string;
  description: string;
  instructionContent: string;
  allowedTools: string[];
  userInvocable: boolean;
  context: 'standard' | 'fork';
  agent?: string; // Only if context is fork
  model?: string;
  platform: Platform;
}

export const INITIAL_SKILL_DATA: SkillData = {
  name: "new-skill",
  description: "Describes what the skill does and when the agent should use it.",
  instructionContent: "# New Skill\n\n## Instructions\n\n1. Step one\n2. Step two",
  allowedTools: [],
  userInvocable: true,
  context: 'standard',
  platform: 'claude-cli'
};

export const TOOL_CATEGORIES = {
  filesystem: ["Read", "Edit", "Replace", "Grep", "Glob", "Ls"],
  web: ["GoogleSearch", "Browser", "Fetch"],
  system: ["Bash", "Analysis", "Inspector", "Computer", "Memory", "Antigravity"]
};

// Flattened list for backward compatibility where needed
export const COMMON_TOOLS = [
  ...TOOL_CATEGORIES.filesystem,
  ...TOOL_CATEGORIES.web,
  ...TOOL_CATEGORIES.system
];
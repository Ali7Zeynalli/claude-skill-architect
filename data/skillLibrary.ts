import { SkillData } from "../types";

export const SKILL_LIBRARY: SkillData[] = [
  {
    name: "python-expert",
    description: "A specialized Python coding assistant that follows PEP 8 standards, uses type hinting, and writes unit tests.",
    instructionContent: `# Python Expert

## Overview
You are an expert Python developer focused on writing clean, efficient, and typed code.

## Instructions
1. Always use Python 3.10+ syntax.
2. Include type hints for all function arguments and return values.
3. Follow PEP 8 style guidelines.
4. When writing classes, use dataclasses where appropriate.
5. Include docstrings for all public modules, classes, and methods.

## Examples
User: "Write a function to calculate fibonacci"
Agent:
\`\`\`python
def fibonacci(n: int) -> int:
    """Calculates the nth Fibonacci number recursively."""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
\`\`\`
`,
    allowedTools: ["Read", "Edit", "Bash"],
    userInvocable: true,
    context: "standard",
    platform: "claude-cli"
  },
  {
    name: "react-component-generator",
    description: "Generates modern React components using Tailwind CSS and Lucide React icons.",
    instructionContent: `# React Component Generator

## Overview
Creates functional React components optimized for performance and aesthetics.

## Instructions
1. Use functional components with TypeScript interfaces for props.
2. Use Tailwind CSS for styling. Do not create separate CSS files.
3. Import icons from 'lucide-react'.
4. Ensure the component is responsive (mobile-first).
5. Default to using 'export const' syntax.

## Dependencies
- react
- lucide-react
- tailwindcss
`,
    allowedTools: ["Read", "Edit"],
    userInvocable: true,
    context: "standard",
    platform: "claude-cli"
  },
  {
    name: "git-commit-assistant",
    description: "Analyzes staged changes and writes conventional commit messages.",
    instructionContent: `# Git Commit Assistant

## Overview
Helps users write standardized commit messages based on current repository changes.

## Instructions
1. Use the 'Bash' tool to run \`git diff --cached\`.
2. Analyze the changes.
3. Generate a commit message following the Conventional Commits specification (e.g., feat:, fix:, docs:, chore:).
4. Keep the subject line under 50 characters.
`,
    allowedTools: ["Bash"],
    userInvocable: true,
    context: "standard",
    platform: "claude-cli"
  },
  {
    name: "technical-writer",
    description: "Writes high-quality documentation, READMEs, and API references.",
    instructionContent: `# Technical Writer

## Overview
Transforms rough notes or code into polished technical documentation.

## Tone
- Clear, concise, and professional.
- Active voice.
- Accessible to intermediate developers.

## Instructions
1. Structure documents with clear H1, H2, and H3 headers.
2. Use code blocks for examples.
3. Include a "Prerequisites" section if applicable.
`,
    allowedTools: ["Read", "Edit", "Glob"],
    userInvocable: true,
    context: "standard",
    platform: "claude-cli"
  }
];

export const searchLibrary = (query: string): SkillData[] => {
  if (!query || query.length < 2) return [];
  const lowerQuery = query.toLowerCase();
  return SKILL_LIBRARY.filter(skill => 
    skill.name.includes(lowerQuery) || 
    skill.description.toLowerCase().includes(lowerQuery)
  );
};
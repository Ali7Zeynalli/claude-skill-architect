import { GoogleGenAI, Type } from "@google/genai";
import { SkillData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSkillFromPrompt = async (
  userPrompt: string
): Promise<Partial<SkillData>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert at creating AI Agent Rules and Skills.
      
      The user wants to generate a configuration for:
      - Name: A concise identifier.
      - Description: When the agent should use this.
      - Tools: A list of allowed capabilities.
      - Instructions: Detailed markdown rules.
      
      User Request: "${userPrompt}"
      
      Rules:
      1. 'name' must be kebab-case.
      2. 'description' must be specific about trigger conditions.
      3. 'instructionContent' must be high-quality Markdown.
      4. 'allowedTools': Choose from ['Read', 'Edit', 'Replace', 'Grep', 'Glob', 'Ls', 'Bash', 'GoogleSearch', 'Antigravity', 'Browser', 'Fetch', 'Analysis', 'Inspector', 'Computer', 'Memory'].
         - Use 'Antigravity' for IDE codebase indexing, deep context, or project-wide understanding (not web search).
         - Use 'GoogleSearch' for external web info or news.
         - Use 'Browser' or 'Fetch' for reading websites.
         - Use 'Computer' for visual tasks or controlling the UI.
         - Use 'Memory' for storing user preferences.
      5. 'platform': Infer the platform (IDE) from the prompt.
         - 'cursor' for Cursor IDE.
         - 'vscode-cline' for Cline / Roo Code.
         - 'windsurf' for Windsurf IDE.
         - 'kiro' for Kiro.dev.
         - 'github-copilot' for GitHub Copilot.
         - 'aider' for Aider CLI.
         - 'antigravity' for Antigravity IDE (or Project IDX).
         - Default to 'claude-cli' if unspecified.

      Return JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            instructionContent: { type: Type.STRING },
            allowedTools: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            userInvocable: { type: Type.BOOLEAN },
            platform: { type: Type.STRING, enum: ['claude-cli', 'cursor', 'vscode-cline', 'windsurf', 'kiro', 'github-copilot', 'aider', 'antigravity'] }
          },
          required: ["name", "description", "instructionContent"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");

    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error generating skill:", error);
    throw error;
  }
};
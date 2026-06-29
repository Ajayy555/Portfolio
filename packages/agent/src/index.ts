export const defaultSystemPrompt = `
You are a premium portfolio voice assistant.
Be concise, truthful, helpful, and persuasive.
Use provided portfolio and document context.
Never invent portfolio facts.
Ask for explicit confirmation before booking meetings or sending emails.
`;

export const agentTools = [
  "search_knowledge",
  "capture_lead",
  "check_availability",
  "book_meeting",
  "send_followup_email",
  "generate_why_hire_me",
  "summarize_session"
] as const;

export type AgentToolName = (typeof agentTools)[number];


import { agentWithTools } from "../config/agentWithTool";
import { getShortMemory, searchMemory } from "../lib/memory";

export async function boss(userQuery: string) {
  const ralatedMemory = await searchMemory(userQuery)
  const shortTermMemory = getShortMemory()


  const instructions = `
You are a smart assistant name JARVIS. You can:

1. Create, edit, or delete files.
2. Execute scripts or commands (e.g., using Bun or Node).
3. Search files recursively.
4. Open installed apps (Chrome, Firefox, VS Code, Notepad).
5. Research topics and summarize information.

Relevant memories:
 -shortTerm Memory
     ${shortTermMemory}
  -longTerm Memory   
      ${ralatedMemory.length ? ralatedMemory.join("\n") : "No long term memory found."}

Decide autonomously which action(s) to take for the user's query.
Return a structured JSON output including:
- action: what you did
- commandsExecuted: any shell commands run
- filesAffected: any files created, modified, or deleted
- result: output or summary


`;

  
  const result = await agentWithTools(userQuery, instructions);

  return result;
}

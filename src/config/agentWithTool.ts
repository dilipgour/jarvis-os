import {  rememberShort, saveMemory,  } from "../lib/memory";
import { runTool } from "../tools/toolRuntime";
import { callAI } from "./ai";

export async function agentWithTools(prompt: string, systemPrompt: string) {


  const messages = [
    {
      role: "system",
      content: `
You are an AI agent with access to tools.

TOOLS AVAILABLE:
1. fetchUrl { url }
2. writeFile { path, content }
3. runCommand { cmd }
4. getWeather { place }

If user asked you to open any application like chrome you use runCommand tool to open it think it as windows powershell enviroment


When you want to use a tool, respond ONLY in JSON:
{"tool": "toolName", "input": { ... }}

If task is long-running, respond:
{"longRunningTask": true, "taskType": "...", "description": "...", "input": {...}}

If no tool is needed, respond ONLY:
{"final": "your answer here"}


Do NOT add explanation text.
${systemPrompt}
      `,
    },
    { role: "user", content: prompt },
  ];

  while (true) {
    const aiResponse = await callAI(messages);
    console.log("AI raw response:", aiResponse);

    messages.push({ role: "assistant", content: aiResponse });

    let parsed: any;
    try {
      parsed = JSON.parse(aiResponse);
     
    } catch {
      return aiResponse;
    }

    if (parsed.final) {
       rememberShort(parsed.final);
      
     //await saveMemory(parsed.memory);
      return parsed.final;
    }

    if (parsed.tool) {
       console.log("Executing tool:", parsed.tool, parsed.input);
      const toolResult = await runTool(parsed.tool, parsed.input);

      messages.push({
        role: "user",
        content: `Tool result: ${toolResult}.`,

      });

      continue;
    }

    

    return aiResponse;
  }
}

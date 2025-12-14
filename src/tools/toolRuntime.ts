import { tools, ToolName, ToolInput } from "./toolbox";

export async function runTool<T extends ToolName>(
  toolName: T,
  input: ToolInput<T>
): Promise<string> {
  const tool = tools[toolName];
  if (!tool) return `❌ Unknown tool: ${toolName}`;

  try {
    //@ts-ignore
    const result = await tool(input);
    return `✔ Tool "${toolName}" executed.\nOutput:\n${JSON.stringify(result)}`;
  } catch (err: any) {
    console.log(err)
    return `❌ Tool "${toolName}" failed: ${err.message}`;
  }
}

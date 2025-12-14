// memory.ts
import { Pinecone } from "@pinecone-database/pinecone";
import { embedText } from "./embed";

type TYPE = "action" | "file" | "command" | "conversation" | "error"

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
});

const index = pinecone.index("jarvis-os");

export async function saveMemory(text: string) {
  const vector = await embedText(text);

  try {


    await index.upsert([
      {
        id: crypto.randomUUID(),
        values: Array.from(vector),
        metadata: {
          text,
          timestamp: Date.now(),
        },
      },
    ]);
  } catch (error) {
    console.log(error)
  }

  return "memory_saved";
}

export async function searchMemory(query: string, topK = 5) {
  const queryVector = await embedText(query);

  try {


    const response = await index.query({
      vector: Array.from(queryVector),
      topK,
      includeMetadata: true,
    });
    return response.matches.map((match) => match.metadata?.text);

  } catch (error) {
    console.log("error......", error)

  }
  return []

}

let shortTermMemory: string[] = [];

export function rememberShort(term: string) {
  shortTermMemory.push(term);
  if (shortTermMemory.length > 20) shortTermMemory.shift(); 
}

export function getShortMemory() {
  return shortTermMemory;
}


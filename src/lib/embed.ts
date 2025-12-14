// embed.ts
import { google } from "@ai-sdk/google";
import { embed } from "ai";

const model = google.textEmbedding("gemini-embedding-001")

export async function embedText(text: string) {
  const { embedding } = await embed({
    model,
    value: text,
  });

  return embedding; // returns Float32Array
}

import { cerebras } from '@ai-sdk/cerebras';
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';


export const callAI = async (messages: { role: string; content: string }[]) => {
  try {

    const prompt = messages
      .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
      .join('\n');



    const { text } = await generateText({
      model: google('gemini-2.5-flash'),   //gemini-2.5-flash
      prompt,
      temperature: 0.3,


    });
 console.log({text})
    return text;
  } catch (error) {
    console.error('callAI error:', error);
    return '❌ AI call failed';
  }
};



// export const callAI = async (messages: { role: string; content: string }[]) => {
//   try {

//     const prompt = messages
//       .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
//       .join('\n');




//     const { text } = await generateText({
//       model: cerebras('gpt-oss-120b'),
//       prompt,
//     });
//     console.log(text)
//     return text;
//   } catch (error) {
//     console.error('callAI error:', error);
//     return '❌ AI call failed';
//   }
// };




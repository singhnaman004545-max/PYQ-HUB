import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function explainQuestion(questionText: string, subject: string, classLevel: string) {
  try {
    // Using gemini-3-flash-preview as recommended for text tasks
    const model = "gemini-3-flash-preview"; 
    const prompt = `
      You are an expert CBSE teacher for Class ${classLevel} ${subject}.
      
      Please explain the following question in detail:
      "${questionText}"

      Structure your response as follows:
      1. **Concept Used**: Briefly identify the key concept or formula required.
      2. **Step-by-Step Solution**: Provide a clear, logical solution.
      3. **Key Topics**: List the specific chapter or topic names from the CBSE syllabus.
      4. **Exam Tip**: A short tip for solving similar questions in an exam.

      IMPORTANT FORMATTING RULES:
      - Use LaTeX for ALL mathematical expressions.
      - Enclose inline math in single dollar signs, e.g., $E = mc^2$.
      - Enclose block math (centered equations) in double dollar signs, e.g., $$E = mc^2$$.
      - Do NOT escape the dollar signs (e.g., do NOT use \\$).
      - Do NOT put spaces between the dollar signs and the math expression (e.g., use $x$ not $ x $).
      - Use Markdown for text formatting (bold, lists, etc.).
      - Keep the tone educational, encouraging, and clear.
    `;

    // Retry logic
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        // Create a timeout promise
        const timeout = new Promise((_, reject) => {
          setTimeout(() => reject(new Error("Request timed out")), 60000); // 60 second timeout
        });

        // Race the API call against the timeout
        const result = await Promise.race([
          ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW // Minimize latency
              }
            }
          }),
          timeout
        ]) as any; // Type assertion to handle the race result

        return result.text;
      } catch (err) {
        attempts++;
        console.warn(`Attempt ${attempts} failed:`, err);
        if (attempts >= maxAttempts) throw err;
        // Wait before retrying (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempts - 1)));
      }
    }
  } catch (error) {
    console.error("Error explaining question:", error);
    throw error; // Re-throw to be handled by the component
  }
}

export async function askDoubt(
  originalQuestion: string,
  explanation: string | null | undefined,
  doubt: string,
  subject: string,
  classLevel: string
) {
  try {
    const model = "gemini-3-flash-preview";
    
    let prompt = `
      You are an expert CBSE teacher for Class ${classLevel} ${subject}.
      
      Original Question: "${originalQuestion}"
      
      Student's Doubt: "${doubt}"
    `;

    if (explanation) {
      prompt += `
      
      Your Previous Explanation:
      ${explanation}
      
      Please answer the student's doubt clearly and concisely, referring back to the explanation if needed.
      `;
    } else {
      prompt += `
      
      Please answer the student's doubt clearly and concisely.
      `;
    }

    prompt += `
      IMPORTANT FORMATTING RULES:
      - Use LaTeX for ALL mathematical expressions.
      - Enclose inline math in single dollar signs, e.g., $E = mc^2$.
      - Enclose block math (centered equations) in double dollar signs, e.g., $$E = mc^2$$.
      - Do NOT escape the dollar signs (e.g., do NOT use \\$).
      - Do NOT put spaces between the dollar signs and the math expression (e.g., use $x$ not $ x $).
      - Use Markdown for text formatting.
      - Keep the tone educational and encouraging.
    `;

    // Retry logic
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        const timeout = new Promise((_, reject) => {
          setTimeout(() => reject(new Error("Request timed out")), 60000); // 60 second timeout
        });

        const result = await Promise.race([
          ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW // Minimize latency
              }
            }
          }),
          timeout
        ]) as any;

        return result.text;
      } catch (err) {
        attempts++;
        console.warn(`Attempt ${attempts} failed:`, err);
        if (attempts >= maxAttempts) throw err;
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempts - 1)));
      }
    }
  } catch (error) {
    console.error("Error answering doubt:", error);
    throw error;
  }
}

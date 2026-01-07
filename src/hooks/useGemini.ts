import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AIResponse } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const useGemini = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [result, setResult] = useState<AIResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const generateText = async (prompt: string) => {
        if (!prompt.trim()) return;

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

            const systemInstruction = `
                You are a professional English tutor. 
                The user will ask for a text on a specific topic or provide text for analysis.
                
                Your task:
                1. Generate (or analyze) the text based on the user's request: "${prompt}".
                2. Determine the CEFR level (A1, A2, B1, B2, C1, C2).
                3. Select 5-7 difficult or interesting words from the text.
                4. Provide a brief definition or translation (in English context) for those words.
                
                IMPORTANT: Return ONLY valid JSON without Markdown formatting (no \`\`\`json blocks). 
                The JSON structure must be strictly:
                {
                  "level": "Level (e.g., B2 - Upper Intermediate)",
                  "topic": "Short Topic Title",
                  "text": "The full generated text here...",
                  "vocabulary": [
                    { "word": "example", "translation": "definition/explanation" }
                  ]
                }
            `;

            const result = await model.generateContent(systemInstruction);
            const response = await result.response;
            let text = response.text();

            text = text.replace(/```json/g, '').replace(/```/g, '').trim();

            const data: AIResponse = JSON.parse(text);
            setResult(data);

        } catch (err) {
            console.error(err);
            setError("Failed to generate content. Please check your API key.");
        } finally {
            setIsLoading(false);
        }
    };

    return { generateText, result, isLoading, error };
};
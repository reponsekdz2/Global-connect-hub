
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectPlan } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = "gemini-2.5-flash";

export const generateBio = async (prompt: string, role: 'professional' | 'client'): Promise<string> => {
  try {
    const roleInstruction = role === 'client' 
      ? "Write a professional and engaging company bio of about 40-60 words for a client profile on a professional networking platform."
      : "Write a professional and engaging user bio of about 40-60 words for a freelancer profile on a professional networking platform.";
    
    const fullPrompt = `Based on the following keywords, ${roleInstruction} Keywords: "${prompt}"`;
    const response = await ai.models.generateContent({
        model,
        contents: fullPrompt,
        config: {
            temperature: 0.7,
            topP: 1,
            topK: 32,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating bio:", error);
    return "Failed to generate bio. Please try again.";
  }
};

export const generateProjectDescription = async (prompt: string): Promise<string> => {
  try {
    const fullPrompt = `Based on the following idea, write a clear and detailed project description for a freelance marketplace. Mention the key deliverables and desired skills. Idea: "${prompt}"`;
     const response = await ai.models.generateContent({
        model,
        contents: fullPrompt,
        config: {
            temperature: 0.8,
            topP: 1,
            topK: 40,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating project description:", error);
    return "Failed to generate project description. Please try again.";
  }
};

export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
    try {
        const prompt = `Translate the following text to ${targetLanguage}: "${text}"`;
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                temperature: 0.3,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error translating text:", error);
        return "Translation failed.";
    }
};

const projectPlanSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: 'A catchy and descriptive project title.' },
        description: { type: Type.STRING, description: 'A detailed project description (around 150-200 words) covering goals, scope, and target users.' },
        keyFeatures: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of 3-5 key features or deliverables.' },
        skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of essential technical and soft skills needed for the project.' },
        budget: {
            type: Type.OBJECT,
            properties: {
                min: { type: Type.INTEGER, description: 'The minimum estimated budget in USD.' },
                max: { type: Type.INTEGER, description: 'The maximum estimated budget in USD.' },
                currency: { type: Type.STRING, description: 'The currency, which should be USD.' }
            },
            required: ['min', 'max', 'currency']
        },
        timeline: { type: Type.STRING, description: 'An estimated project timeline, e.g., "3-4 months".' },
        businessPlan: {
            type: Type.OBJECT,
            properties: {
                targetAudience: { type: Type.STRING, description: 'A description of the primary target audience.' },
                monetization: { type: Type.STRING, description: 'Potential monetization strategies.' },
                marketing: { type: Type.STRING, description: 'Initial marketing and outreach ideas.' }
            },
            required: ['targetAudience', 'monetization', 'marketing']
        }
    },
    required: ['title', 'description', 'keyFeatures', 'skills', 'budget', 'timeline', 'businessPlan']
};

export const generateProjectPlan = async (prompt: string): Promise<ProjectPlan | null> => {
    try {
        const fullPrompt = `Analyze the following project idea and generate a comprehensive business and project plan. The idea is: "${prompt}". Provide a detailed plan covering all aspects defined in the schema.`;
        const response = await ai.models.generateContent({
            model,
            contents: fullPrompt,
            config: {
                temperature: 0.7,
                responseMimeType: "application/json",
                responseSchema: projectPlanSchema
            }
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as ProjectPlan;
    } catch (error) {
        console.error("Error generating project plan:", error);
        return null;
    }
};
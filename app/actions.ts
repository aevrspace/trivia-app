'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface TriviaQuestion {
  question: string;
  answer: string;
  category: string;
}

export async function generateTrivia(category: string): Promise<TriviaQuestion> {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('GEMINI_API_KEY is not set. Returning mock data.');
    return {
      question: 'This is a mock question because the API key is missing. What is the capital of France?',
      answer: 'Paris',
      category: category,
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Generate a single interesting and unique trivia question for the category "${category}". 
    Return ONLY a JSON object with the following structure:
    {
      "question": "The trivia question",
      "answer": "The answer to the question"
    }
    Do not include markdown formatting or code blocks. Just the raw JSON string.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up any potential markdown code blocks if the model ignores instructions
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    const data = JSON.parse(cleanText);

    return {
      question: data.question,
      answer: data.answer,
      category: category,
    };
  } catch (error) {
    console.error('Error generating trivia:', error);
    return {
      question: 'Failed to generate a question. Please try again.',
      answer: 'Error',
      category: category,
    };
  }
}

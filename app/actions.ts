// ./app/actions.ts

'use server';

import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText } from 'ai';

/**
 * Represents a trivia question with its answer and category
 */
export interface TriviaQuestion {
  question: string;
  answer: string;
  category: string;
}

/**
 * Generates a trivia question for the specified category using Google's Gemini model.
 * Uses Vercel AI SDK for consistent error handling and retry logic.
 * 
 * @param category - The trivia category (e.g., "Science", "History", "Sports")
 * @returns A TriviaQuestion object with question, answer, and category
 * @throws Error with user-friendly messages for common failure scenarios
 */
export async function generateTrivia(category: string): Promise<TriviaQuestion> {
  const apiKey = process.env.GEMINI_API_KEY;

  // Validate API key is present
  if (!apiKey) {
    console.error('GEMINI_API_KEY environment variable is not set');
    throw new Error(
      'API key is missing. Please configure GEMINI_API_KEY in your environment variables.'
    );
  }

  try {
    // Initialize Google AI provider with API key
    const google = createGoogleGenerativeAI({
      apiKey: apiKey,
    });

    // Generate trivia question using Gemini model
    const { text } = await generateText({
      model: google('gemini-2.5-flash'),
      prompt: buildTriviaPrompt(category),
      temperature: 0.8, // Higher temperature for more creative/varied questions
      maxRetries: 2, // Retry failed requests up to 2 times
    });

    // Extract and parse JSON from response
    const triviaData = parseJsonResponse(text);

    return {
      question: triviaData.question,
      answer: triviaData.answer,
      category: category,
    };
  } catch (error) {
    // Handle specific error types with user-friendly messages
    if (error instanceof Error) {
      const errorMsg = error.message.toLowerCase();

      // Handle rate limiting / service overload
      if (errorMsg.includes('overloaded') || errorMsg.includes('503')) {
        throw new Error(
          'The Gemini API is currently overloaded. Please try again in a few moments.'
        );
      }

      // Handle authentication errors
      if (
        errorMsg.includes('api key') ||
        errorMsg.includes('401') ||
        errorMsg.includes('403')
      ) {
        throw new Error(
          'API key error. Please check your GEMINI_API_KEY configuration.'
        );
      }

      // Handle network errors
      if (errorMsg.includes('network') || errorMsg.includes('econnrefused')) {
        throw new Error(
          'Network error. Please check your internet connection and try again.'
        );
      }

      // Handle JSON parsing errors
      if (errorMsg.includes('json') || errorMsg.includes('parse')) {
        console.error('Failed to parse AI response:', error);
        throw new Error(
          'Failed to generate a valid trivia question. Please try again.'
        );
      }
    }

    // Log unexpected errors for debugging
    console.error('Unexpected error generating trivia:', error);
    throw new Error(
      'Failed to generate trivia question. Please try again later.'
    );
  }
}

/**
 * Constructs the prompt for generating trivia questions.
 * Instructs the model to return only JSON without markdown formatting.
 * 
 * @param category - The trivia category
 * @returns Formatted prompt string
 */
function buildTriviaPrompt(category: string): string {
  return `Generate a single interesting and unique trivia question for the category "${category}".

IMPORTANT: Return ONLY a valid JSON object with this exact structure:
{
  "question": "The trivia question text",
  "answer": "The answer to the question"
}

Requirements:
- Make the question challenging but fair
- Ensure the answer is clear and factual
- Do NOT include markdown code blocks, backticks, or any other formatting
- Return ONLY the raw JSON object`;
}

/**
 * Parses JSON response from the AI model, handling common formatting issues.
 * Strips markdown code blocks and extracts valid JSON.
 * 
 * @param text - Raw text response from AI model
 * @returns Parsed trivia data object
 * @throws Error if JSON cannot be extracted or parsed
 */
function parseJsonResponse(text: string): { question: string; answer: string } {
  // Remove markdown code blocks if present
  let cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  // Try to extract JSON object if embedded in other text
  const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    cleanText = jsonMatch[0];
  }

  try {
    const data = JSON.parse(cleanText);

    // Validate required fields
    if (!data.question || !data.answer) {
      throw new Error('Missing required fields in response');
    }

    return {
      question: data.question.trim(),
      answer: data.answer.trim(),
    };
  } catch (parseError) {
    console.error('JSON parsing failed. Raw text:', text);
    throw new Error('Failed to parse AI response as valid JSON');
  }
}
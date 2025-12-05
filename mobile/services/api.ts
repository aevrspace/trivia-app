import { Platform } from "react-native";

const getBaseUrl = () => {
  if (Platform.OS === "android") {
    return "http://10.0.2.2:3000";
  }
  return "http://localhost:3000";
};

export const API_URL = getBaseUrl();

export interface TriviaQuestion {
  question: string;
  answer: string;
  category: string;
}

export const fetchTrivia = async (
  category: string
): Promise<TriviaQuestion> => {
  try {
    const response = await fetch(
      `${API_URL}/api/trivia?category=${encodeURIComponent(category)}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch trivia");
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data;
  } catch (error) {
    console.error("Error fetching trivia:", error);
    throw error;
  }
};

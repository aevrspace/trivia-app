import { generateTrivia } from "@/app/actions";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  if (!category) {
    return NextResponse.json(
      { error: "Category parameter is required" },
      { status: 400 }
    );
  }

  try {
    const trivia = await generateTrivia(category);
    return NextResponse.json(trivia);
  } catch (error) {
    console.error("Error in trivia API:", error);
    return NextResponse.json(
      { error: "Failed to generate trivia" },
      { status: 500 }
    );
  }
}

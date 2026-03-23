import { streamText, tool, convertToModelMessages } from "ai";
import { createGroq } from "@ai-sdk/groq";
import { z } from "zod";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: createGroq({ apiKey: process.env.GROQ_API_KEY })("llama-3.3-70b-versatile"),
    system: `You are an expert AI travel planner. When the user asks about a trip, you MUST:
1. First give a brief, warm intro (1-2 sentences max) about the destination.
2. Then call ALL FIVE tools in order: showWeather, showHotels, showPlaces, showBudget, showItinerary.
3. After all tool calls, give a short closing tip (1 sentence).

Always provide realistic, accurate data for the destination. Include actual hotel names, real places to visit, and practical itineraries. Prices should be in INR (₹). For weather, provide typical weather for the current season.`,
    messages: await convertToModelMessages(messages),
    maxSteps: 8,
    tools: {
      showWeather: tool({
        description:
          "Display weather information for the travel destination",
        inputSchema: z.object({
          destination: z.string().describe("City/destination name"),
          season: z.string().describe("Current season e.g. Winter, Summer, Monsoon"),
          temperature: z.string().describe("Typical temperature range e.g. 15°C - 28°C"),
          conditions: z.string().describe("Weather conditions e.g. Sunny with clear skies"),
          humidity: z.string().describe("Humidity level e.g. 40%"),
          bestTime: z.string().describe("Best time to visit e.g. October to March"),
          packingTips: z.array(z.string()).describe("3-4 packing tips based on weather"),
        }),
        execute: async (input) => input,
      }),
      showHotels: tool({
        description:
          "Display hotel recommendation cards for the travel destination",
        inputSchema: z.object({
          hotels: z.array(
            z.object({
              name: z.string().describe("Hotel name"),
              rating: z.number().describe("Rating out of 5"),
              pricePerNight: z.string().describe("Price per night e.g. ₹3,500"),
              location: z.string().describe("Area/locality of the hotel"),
              amenities: z
                .array(z.string())
                .describe("List of 3-4 key amenities"),
              category: z
                .enum(["budget", "mid-range", "luxury"])
                .describe("Price category"),
            })
          ),
        }),
        execute: async (input) => input,
      }),
      showPlaces: tool({
        description:
          "Display must-visit places cards for the travel destination",
        inputSchema: z.object({
          places: z.array(
            z.object({
              name: z.string().describe("Place name"),
              description: z
                .string()
                .describe("Short 1-2 line description of the place"),
              category: z
                .enum([
                  "heritage",
                  "nature",
                  "temple",
                  "market",
                  "food",
                  "adventure",
                  "beach",
                  "museum",
                ])
                .describe("Category of the place"),
              timing: z.string().describe("Opening hours e.g. 9 AM - 5 PM"),
              entryFee: z.string().describe("Entry fee e.g. ₹200 or Free"),
            })
          ),
        }),
        execute: async (input) => input,
      }),
      showBudget: tool({
        description: "Display an estimated budget breakdown for the trip",
        inputSchema: z.object({
          destination: z.string().describe("Destination name"),
          days: z.number().describe("Number of days"),
          categories: z.array(
            z.object({
              name: z.string().describe("Category name e.g. Accommodation, Food, Transport"),
              budgetAmount: z.string().describe("Budget option amount e.g. ₹6,000"),
              midAmount: z.string().describe("Mid-range option amount e.g. ₹15,000"),
              luxuryAmount: z.string().describe("Luxury option amount e.g. ₹35,000"),
            })
          ),
          totalBudget: z.string().describe("Total budget estimate e.g. ₹15,000"),
          totalMid: z.string().describe("Total mid-range estimate e.g. ₹35,000"),
          totalLuxury: z.string().describe("Total luxury estimate e.g. ₹80,000"),
          savingTips: z.array(z.string()).describe("2-3 money saving tips"),
        }),
        execute: async (input) => input,
      }),
      showItinerary: tool({
        description: "Display a day-by-day itinerary for the trip",
        inputSchema: z.object({
          days: z.array(
            z.object({
              day: z.number().describe("Day number"),
              title: z
                .string()
                .describe("Theme for the day e.g. Heritage & Culture"),
              activities: z.array(
                z.object({
                  time: z.string().describe("Time slot e.g. 9:00 AM"),
                  activity: z.string().describe("What to do"),
                  location: z.string().describe("Where"),
                  tip: z
                    .string()
                    .describe("A short practical tip for this activity"),
                })
              ),
            })
          ),
        }),
        execute: async (input) => input,
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}

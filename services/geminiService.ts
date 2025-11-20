import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ParsedReservation } from "../types";

// Initialize the API client
// Note: API_KEY is expected to be in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractReservationData = async (text: string): Promise<ParsedReservation> => {
  const modelName = 'gemini-2.5-flash';

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      tourName: {
        type: Type.STRING,
        description: "The main title or name of the tour or activity."
      },
      option: {
        type: Type.STRING,
        description: "Specific option, grade, or variant of the tour (e.g., 'Departure from Asiatique'). Set to null if not found.",
        nullable: true,
      },
      reservationCode: {
        type: Type.STRING,
        description: "The booking reference number, ticket ID, or confirmation code."
      },
      passengerName: {
        type: Type.STRING,
        description: "The name of the lead traveler or main customer."
      },
      totalPassengers: {
        type: Type.INTEGER,
        description: "The total number of people (adults + children + infants) participating."
      },
      adultCount: {
        type: Type.INTEGER,
        description: "The number of adults. If participants are listed without age groups, treat them as adults."
      },
      childrenCount: {
        type: Type.INTEGER,
        description: "The number of children specified. 0 if none."
      },
      infantCount: {
        type: Type.INTEGER,
        description: "The number of infants specified. 0 if none."
      },
      dateTime: {
        type: Type.STRING,
        description: "The date and time of the event formatted nicely (e.g., 'December 22, 2025 5:00 PM')."
      },
      pickupLocation: {
        type: Type.STRING,
        description: "The specific pickup hotel, address, or meeting point. Set to null if not explicitly stated or if it is 'Meeting Point' without a specific address.",
        nullable: true,
      }
    },
    required: ["tourName", "reservationCode", "passengerName", "totalPassengers", "adultCount", "childrenCount", "infantCount", "dateTime"],
  };

  const prompt = `
    Analyze the following reservation email text and extract the booking details.
    
    The output must adhere strictly to the JSON schema provided.
    
    Rules for extraction:
    1. 'option': Look for "Departure from..." or specific ticket types (e.g., "Show Ticket Round Trip Transfer").
    2. 'adultCount': Extract the number of adults. If the text says "2 x Adults, 1 Infant", adultCount is 2. If it just says "Participants: 2" without specifying types, assume 2 adults.
    3. 'totalPassengers': Sum of adults + children + infants.
    4. 'pickupLocation': Look for "Pickup", "Meeting Point", or specific hotel names listed under location details.
    5. 'dateTime': Combine Date and Time if they are separate.

    Input Text:
    """
    ${text}
    """
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.1, // Low temperature for factual extraction
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No content generated from Gemini.");
    }

    const parsed = JSON.parse(jsonText) as ParsedReservation;
    return parsed;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
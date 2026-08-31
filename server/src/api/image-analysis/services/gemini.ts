import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export const analyzeImage = async (filePath: string) => {
    try {
        const uploadedFile = await ai.files.upload({
            file: filePath,
            config: { mimeType: "image/jpeg" }
        });

        const interaction = await ai.interactions.create({
            model: "gemini-3.7-flash",
            input: [
                { type: "text", text: "Extract the food name and estimated calories from this image in a JSON object." },
                {
                    type: "image",
                    uri: uploadedFile.uri,
                    mime_type: uploadedFile.mimeType
                }
            ],
            response_format: [
                {
                    type: "text",
                    mime_type: "application/json",
                    schema: {
                        type: "object",
                        properties: {
                            name: { type: "string" },
                            calories: { type: "number" }
                        },
                        required: ["name", "calories"]
                    }
                }
            ]
        });

        return JSON.parse(interaction.output_text || "{}");
    } catch (error) {
        console.log("ERROR CAUGHT:", error);
        throw error;
    }
};
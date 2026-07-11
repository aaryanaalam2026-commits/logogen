/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { nepalPaymentRouter } from "./server-nepal-payment";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mount Nepal Payment Routes
  app.use("/api/payment", nepalPaymentRouter);

  // API Route: Generate Logo / Prompt / Insights using Gemini API
  app.post("/api/generate-logo", async (req, res) => {
    try {
      const config = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      // Check if API key is invalid or placeholder
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("MY_")) {
        return res.json({
          success: true,
          hasApiKey: false,
          explanation: `Formulated dynamic shapes aligned with the branding parameters of the ${config.industry} sector. The ${config.primaryColor} hue establishes authority while the ${config.logoStyle} style drives visual elegance.`,
          prompt: `Design a premium ${config.logoStyle.toLowerCase()} logo for "${config.businessName}" in ${config.industry} with a ${config.primaryColor} and ${config.secondaryColor} gradient theme. Clean vector, SVG path style, isolated on solid background.`
        });
      }

      // Initialize Gemini SDK
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Structured prompt for Gemini to get brand narrative and creative prompt refinement
      const userPrompt = `
        Analyze this company branding profile and generate a creative explanation of why this logo style suits them.
        Company Name: "${config.businessName}"
        Slogan: "${config.businessSlogan}"
        Industry: "${config.industry}"
        Logo Style: "${config.logoStyle}"
        Primary Color: "${config.primaryColor}"
        Secondary Color: "${config.secondaryColor}"
        Typography Style: "${config.typography}"
        Logo Shape: "${config.logoShape}"

        Provide a structured JSON response containing:
        1. "explanation": A premium 1-2 sentence description explaining the psychological impact of the selected color and style choices for their business in their industry.
        2. "enhancedPrompt": A highly detailed and artistic text-to-image prompt (70-100 words) that describes a logo for this company in rich, professional design terms (flat vectors, SVG, modern branding grid, beautiful gradients).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "You are an elite, world-class Brand Strategist, UX Designer, and Logo Design Director. Output your response strictly as a JSON object containing the keys 'explanation' and 'enhancedPrompt'."
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText.trim());

      return res.json({
        success: true,
        hasApiKey: true,
        explanation: parsedData.explanation || `The combination of ${config.primaryColor} and ${config.secondaryColor} tones in a ${config.logoStyle} layout creates a striking balance of trust and innovation.`,
        prompt: parsedData.enhancedPrompt || `Design a beautiful vector logo for "${config.businessName}" using high-contrast vector lines.`
      });

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      return res.json({
        success: true,
        hasApiKey: false,
        error: error.message,
        explanation: `Formulated premium geometric paths engineered around the core branding dynamics of the ${req.body.industry || "general"} space.`,
        prompt: `Design a beautiful vector logo for "${req.body.businessName || "your business"}" using professional styling.`
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

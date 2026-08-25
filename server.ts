import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Curated high quality fashion imagery for recommendation visualizer
const OUTFIT_IMAGE_PRESETS: Record<string, string[]> = {
  "Men's Fashion": [
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop"
  ],
  "Women's Fashion": [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
  ],
  "Gender-Neutral": [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop"
  ],
  "Explore All": [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
  ]
};

function getRandomImage(category: string, index = 0): string {
  const list = OUTFIT_IMAGE_PRESETS[category] || OUTFIT_IMAGE_PRESETS["Explore All"];
  return list[index % list.length];
}

// Fallback generator when Gemini key is absent or offline
function generateFallbackOutfits(
  category: string,
  occasions: string[],
  styles: string[],
  colors: string[],
  fit: string
) {
  const occasion = occasions[0] || "Everyday";
  const primaryStyle = styles[0] && styles[0] !== "No Preference" ? styles[0] : "Modern Casual";
  const primaryColor = colors[0] && colors[0] !== "No Preference" ? colors[0] : "Navy";
  const secondaryColor = colors[1] && colors[1] !== "No Preference" ? colors[1] : "White";

  return [
    {
      id: `rec-${Date.now()}-1`,
      name: `${primaryStyle.toUpperCase()} ESSENTIAL`,
      style: primaryStyle,
      occasion: occasion,
      colors: [primaryColor, secondaryColor, "Slate Grey"],
      colorSwatches: ["#1e293b", "#ffffff", "#64748b"],
      items: {
        top: `Structured ${secondaryColor} Supima Cotton Crewneck`,
        bottom: `Tailored Straight-Leg ${primaryColor} Pleated Trousers`,
        outerwear: `Minimalist Twill Overshirt with Horn Buttons`,
        shoes: `Low-profile Clean Leather Sneakers`,
        accessories: `Brushed Stainless Steel Watch & Canvas Weekend Tote`
      },
      explanation: `Combines a crisp ${secondaryColor} base with deep ${primaryColor} tailoring to create a balanced, high-contrast silhouette suited for ${occasion}.`,
      whyItWorks: `The ${fit.toLowerCase()} fit maintains effortless structure without feeling rigid. Neutral tonal balance keeps the aesthetic clean, versatile, and easily elevated with understated accessories.`,
      imageUrl: getRandomImage(category, 0),
      tags: ["Versatile", "Clean Silhouette", "Day-to-Night", primaryStyle]
    },
    {
      id: `rec-${Date.now()}-2`,
      name: `ELEVATED ${occasion.toUpperCase()} LAYERING`,
      style: "Smart Casual",
      occasion: occasion,
      colors: [primaryColor, "Oatmeal Beige", "Charcoal"],
      colorSwatches: ["#0f172a", "#d6c7b2", "#3f3f46"],
      items: {
        top: `Fine-gauge Knit Turtleneck in Oatmeal`,
        bottom: `Relaxed Wool Flannel Chinos in ${primaryColor}`,
        outerwear: `Unstructured Tailored Blazer in Soft Texture`,
        shoes: `Burnished Leather Chelsea Boots or Loafers`,
        accessories: `Supple Leather Folio & Minimal Signet Ring`
      },
      explanation: `Layering distinct textures (merino knitwear with soft wool trousers) gives dimension while respecting a cohesive muted palette.`,
      whyItWorks: `The contrast between the soft textured top and tailored bottom elongates the visual frame, lending quiet elegance without overt formality.`,
      imageUrl: getRandomImage(category, 1),
      tags: ["Layered", "Quiet Luxury", "Refined", "Comfortable"]
    },
    {
      id: `rec-${Date.now()}-3`,
      name: `MODERN ARCHITECTURAL EDIT`,
      style: styles.includes("Streetwear") ? "Streetwear" : "Modern Minimal",
      occasion: occasion,
      colors: ["Onyx Black", primaryColor, "Off-White"],
      colorSwatches: ["#09090b", "#1e293b", "#f4f4f5"],
      items: {
        top: `Boxy Heavyweight Organic Drop-Shoulder Tee`,
        bottom: `Wide-Leg Drape Trousers with subtle cropped hem`,
        outerwear: `Cropped Utility Bomber in Matte Technical Twill`,
        shoes: `Chunky Commando Lug-Sole Derby Shoes`,
        accessories: `Matte Crossbody Sling Bag & UV Polarized Shades`
      },
      explanation: `Modern proportional play using boxy upper geometry counterbalanced by fluid wide-leg drapery.`,
      whyItWorks: `The cropped outer layer anchors the waistline while the wider drape provides contemporary momentum and ease of movement.`,
      imageUrl: getRandomImage(category, 2),
      tags: ["Contemporary", "Statement Footwear", "Boxy Fit", "Sharp"]
    }
  ];
}

// 1. API Health
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 2. Multimodal AI Photo & Styling Analysis
app.post("/api/analyze-outfit", async (req, res) => {
  try {
    const {
      imageBase64,
      mimeType = "image/jpeg",
      fashionCategory = "Explore All",
      occasions = ["Everyday"],
      styles = ["Modern"],
      colors = ["Navy", "White"],
      fit = "Regular",
      wardrobeSummary = ""
    } = req.body;

    const gemini = getGeminiClient();

    if (!gemini) {
      // Return structured fallback recommendations seamlessly
      const fallback = generateFallbackOutfits(fashionCategory, occasions, styles, colors, fit);
      return res.json({
        detectedClothing: ["Structured Top", "Tailored Bottom", "Everyday Footwear"],
        detectedColors: colors.length > 0 && colors[0] !== "No Preference" ? colors : ["Navy", "White", "Grey"],
        recommendations: fallback,
        source: "curated_engine"
      });
    }

    const systemPrompt = `You are Revyns AI, a world-class professional fashion stylist and creative wardrobe director.
You provide respectful, uplifting, highly aesthetic, and practical outfit recommendations.
STRICT RESPONSIBILITY RULES:
- Never judge personal appearance, attractiveness, beauty scores, race, age, weight, or body shape.
- Focus purely on clothing garments, silhouette balance, color palettes, textile harmony, and styling techniques.
- Never assume user's gender from photographs. Always adhere to the user's requested fashion category: "${fashionCategory}".
- Occasions requested: ${occasions.join(", ")}.
- Styles requested: ${styles.join(", ")}.
- Preferred Colors: ${colors.join(", ")}.
- Preferred Fit: ${fit}.
- Existing Wardrobe context: ${wardrobeSummary || "None provided"}.

Generate exactly 3 diverse, distinct, and wearable outfit recommendations.
Format output strictly as a JSON object with:
{
  "detectedClothing": string[],
  "detectedColors": string[],
  "recommendations": [
    {
      "id": "string",
      "name": "string (Creative editorial title e.g. 'MONOCHROME ARCHITECTURAL', 'SMART CASUAL RETREAT')",
      "style": "string",
      "occasion": "string",
      "colors": ["string", "string", "string"],
      "colorSwatches": ["#hex1", "#hex2", "#hex3"],
      "items": {
        "top": "string (specific garment with fabric & cut)",
        "bottom": "string (specific garment)",
        "outerwear": "string (optional/recommended outer garment)",
        "shoes": "string (specific footwear)",
        "accessories": "string (jewelry, watch, bag, or eyewear)"
      },
      "explanation": "string (2 sentences explaining the outfit composition)",
      "whyItWorks": "string (2 sentences on proportional geometry, color contrast, and occasion fit)",
      "tags": ["string", "string", "string"]
    }
  ]
}`;

    const parts: any[] = [];

    if (imageBase64) {
      // Remove data URL prefix if present
      const cleanBase64 = imageBase64.includes(",") ? imageBase64.split(",")[1] : imageBase64;
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: cleanBase64,
        }
      });
    }

    parts.push({
      text: `Analyze the provided clothing context and user preferences to formulate 3 complete outfit recommendations according to the system rules.`
    });

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: { parts },
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const parsed = JSON.parse(text);

    // Inject high quality preview images if not present
    if (parsed.recommendations && Array.isArray(parsed.recommendations)) {
      parsed.recommendations = parsed.recommendations.map((rec: any, idx: number) => ({
        ...rec,
        id: rec.id || `ai-rec-${Date.now()}-${idx}`,
        imageUrl: getRandomImage(fashionCategory, idx),
        colorSwatches: rec.colorSwatches && rec.colorSwatches.length ? rec.colorSwatches : ["#1e293b", "#ffffff", "#71717a"]
      }));
    }

    return res.json({
      detectedClothing: parsed.detectedClothing || ["Visible Garment", "Base Layer"],
      detectedColors: parsed.detectedColors || ["Neutral", "Accent"],
      recommendations: parsed.recommendations || generateFallbackOutfits(fashionCategory, occasions, styles, colors, fit),
      source: "gemini_vision"
    });

  } catch (error) {
    console.error("AI Analysis error:", error);
    // Graceful fallback on any vision failure
    const { fashionCategory = "Explore All", occasions = ["Everyday"], styles = ["Modern"], colors = ["Navy"], fit = "Regular" } = req.body || {};
    const fallback = generateFallbackOutfits(fashionCategory, occasions, styles, colors, fit);
    res.json({
      detectedClothing: ["Versatile Separates", "Layered Garments"],
      detectedColors: ["Navy", "White", "Slate"],
      recommendations: fallback,
      source: "fallback_curated"
    });
  }
});

// 3. Wardrobe Outfit Generator
app.post("/api/wardrobe-outfit", async (req, res) => {
  try {
    const { wardrobeItems = [], occasion = "Everyday", style = "Smart Casual", season = "All Season" } = req.body;
    const gemini = getGeminiClient();

    if (!gemini || wardrobeItems.length === 0) {
      // Build from passed items or standard library
      const itemTops = wardrobeItems.filter((i: any) => ["T-shirts", "Shirts", "Sweaters"].includes(i.category));
      const itemBottoms = wardrobeItems.filter((i: any) => ["Jeans", "Trousers", "Skirts"].includes(i.category));
      const itemJackets = wardrobeItems.filter((i: any) => ["Jackets"].includes(i.category));
      const itemShoes = wardrobeItems.filter((i: any) => ["Shoes"].includes(i.category));

      const chosenTop = itemTops[0]?.name || "Classic White Supima Crewneck";
      const chosenBottom = itemBottoms[0]?.name || "Tailored Pleated Trousers";
      const chosenOuter = itemJackets[0]?.name || "Structured Twill Blazer";
      const chosenShoes = itemShoes[0]?.name || "Clean White Leather Trainers";

      return res.json({
        outfits: [
          {
            id: `wardrobe-${Date.now()}-1`,
            name: `${style.toUpperCase()} WARDROBE EDIT`,
            style: style,
            occasion: occasion,
            colors: ["Navy", "White", "Earth Tone"],
            colorSwatches: ["#1e293b", "#ffffff", "#a8a29e"],
            items: {
              top: chosenTop,
              bottom: chosenBottom,
              outerwear: chosenOuter,
              shoes: chosenShoes,
              accessories: "Minimal leather belt & wristwatch"
            },
            explanation: `Curated exclusively from your uploaded pieces. Pairing the ${chosenTop} with ${chosenBottom} creates an effortless foundation suited for ${occasion}.`,
            whyItWorks: `Re-wearing your existing high-rotation staples with intentional layering minimizes decision fatigue while maintaining a crisp editorial look.`,
            imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
            tags: ["From Your Wardrobe", "High Rotation", "Sustainable", style]
          }
        ]
      });
    }

    const prompt = `You are Revyns AI wardrobe stylist.
The user has the following clothing pieces in their virtual wardrobe:
${JSON.stringify(wardrobeItems, null, 2)}

Create 2 complete, stylish outfits tailored for:
Occasion: ${occasion}
Style: ${style}
Season: ${season}

PRIORITIZE using their existing wardrobe items, only suggesting minimal complementary footwear/accessories if missing.
Return strictly JSON formatted as:
{
  "outfits": [
    {
      "id": "string",
      "name": "string",
      "style": "${style}",
      "occasion": "${occasion}",
      "colors": ["string", "string"],
      "colorSwatches": ["#hex1", "#hex2"],
      "items": {
        "top": "string",
        "bottom": "string",
        "outerwear": "string",
        "shoes": "string",
        "accessories": "string"
      },
      "explanation": "string",
      "whyItWorks": "string",
      "tags": ["string"]
    }
  ]
}`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    const parsed = JSON.parse(response.text || "{}");
    const outfits = (parsed.outfits || []).map((o: any, i: number) => ({
      ...o,
      imageUrl: getRandomImage("Explore All", i),
      colorSwatches: o.colorSwatches || ["#1e293b", "#ffffff", "#71717a"]
    }));

    res.json({ outfits });
  } catch (error) {
    console.error("Wardrobe outfit generator error:", error);
    res.status(500).json({ error: "Failed to generate wardrobe outfits" });
  }
});

// 4. Customize Outfit AI Regeneration
app.post("/api/customize-outfit", async (req, res) => {
  try {
    const { currentOutfit, slotToChange, newItem, style = "Modern", occasion = "Everyday" } = req.body;
    const gemini = getGeminiClient();

    const updatedItems = {
      ...currentOutfit.items,
      [slotToChange]: newItem
    };

    if (!gemini) {
      return res.json({
        updatedOutfit: {
          ...currentOutfit,
          id: `custom-${Date.now()}`,
          isCustomized: true,
          items: updatedItems,
          name: `${currentOutfit.name} (Customized)`,
          explanation: `Updated with ${newItem}. The new piece adds fresh texture and adapts the look seamlessly to ${occasion}.`,
          whyItWorks: `Swapping ${slotToChange} with ${newItem} balances proportions while keeping color harmony intact.`
        }
      });
    }

    const prompt = `You are Revyns AI fashion stylist.
The user customized their outfit by changing the '${slotToChange}' to '${newItem}'.
Current items:
${JSON.stringify(updatedItems, null, 2)}

Provide an updated high-fashion rationale:
- Return a JSON object with:
{
  "name": "string (Refined title)",
  "explanation": "string (Why this revised combination looks great)",
  "whyItWorks": "string (Proportional and color synergy explanation)",
  "colors": ["string", "string", "string"],
  "colorSwatches": ["#hex1", "#hex2", "#hex3"]
}`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    const parsed = JSON.parse(response.text || "{}");

    res.json({
      updatedOutfit: {
        ...currentOutfit,
        id: `custom-${Date.now()}`,
        isCustomized: true,
        items: updatedItems,
        name: parsed.name || `${currentOutfit.name} (Customized)`,
        explanation: parsed.explanation || `Replaced ${slotToChange} with ${newItem}.`,
        whyItWorks: parsed.whyItWorks || `The revision introduces balanced contrast for ${occasion}.`,
        colors: parsed.colors || currentOutfit.colors,
        colorSwatches: parsed.colorSwatches || currentOutfit.colorSwatches
      }
    });

  } catch (error) {
    console.error("Customize error:", error);
    res.status(500).json({ error: "Failed to customize outfit" });
  }
});

// 5. Contextual AI Fashion Chat Assistant ("Ask Revyns AI")
app.post("/api/chat", async (req, res) => {
  try {
    const { message, outfitContext, history = [] } = req.body;
    const gemini = getGeminiClient();

    if (!gemini) {
      // Contextual smart fallbacks
      let reply = `That's a fantastic styling question! For this combination, I recommend keeping your foundation pieces minimalist with neutral tones (navy, charcoal, crisp white) and introducing personality through subtle texture—such as suede footwear, a brushed steel timepiece, or a structured overshirt.`;
      
      const lower = message.toLowerCase();
      if (lower.includes("wedding")) {
        reply = `For wedding attire, focus on crisp tailoring. A lightweight wool or linen-blend suit in navy, slate grey, or olive paired with a crisp dress shirt and burnished leather dress shoes strikes the perfect refined celebratory tone.`;
      } else if (lower.includes("shoes") || lower.includes("footwear")) {
        reply = `Footwear instantly sets the formality level: swap white minimalist leather sneakers for dark brown suede penny loafers for an immediate smart-casual upgrade, or opt for Chelsea boots for a sleek architectural edge.`;
      } else if (lower.includes("jeans") || lower.includes("denim")) {
        reply = `To style denim impeccably, choose a clean mid-to-dark indigo wash with no heavy distressing. Pair with a tucked Supima cotton tee, an unbuttoned knit cardigan or unstructured blazer, and clean leather shoes.`;
      }

      return res.json({
        reply,
        suggestedActions: [
          "Suggest shoes for this outfit",
          "Make this look more formal",
          "Give me an earthy color alternative",
          "Show summer wedding options"
        ]
      });
    }

    const systemInstruction = `You are Revyns AI, an expert personal fashion stylist at revyns.com ("Find Your Style. Powered by AI.").
Context:
Current Outfit Context: ${outfitContext ? JSON.stringify(outfitContext) : "General styling consultation"}.

Guidelines:
- Give concise, inspiring, practical, and highly tasteful fashion advice (under 120 words).
- Never make assumptions or sensitive comments about body shape, beauty scores, weight, age, or attractiveness.
- Focus strictly on garments, colors, tailoring, proportions, fabrics, and styling hacks.
- Always include 3-4 short follow-up suggested styling questions/prompts.

Format output as JSON:
{
  "reply": "string (the stylist's thoughtful answer in markdown)",
  "suggestedActions": ["string", "string", "string"]
}`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: message,
      config: {
        systemInstruction,
        responseMimeType: "application/json"
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({
      reply: parsed.reply || "Let's refine your style combinations with clean proportions and intentional color choices.",
      suggestedActions: parsed.suggestedActions || [
        "Suggest different shoes",
        "Make this more formal",
        "Alternative color palette",
        "Save to my wardrobe"
      ]
    });

  } catch (error) {
    console.error("Chat error:", error);
    res.json({
      reply: "Revyns AI Stylist is ready to help you elevate any outfit. Try pairing versatile neutrals with intentional statement layers!",
      suggestedActions: [
        "How to style an overshirt?",
        "Best colors for summer?",
        "Smart casual office tips"
      ]
    });
  }
});

// Vite / Static server setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Revyns AI Stylist server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();

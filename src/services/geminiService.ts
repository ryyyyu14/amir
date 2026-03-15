import { GoogleGenAI, ThinkingLevel, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateSpeech(text: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Puck" }, // Puck or Zephyr
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/mp3;base64,${base64Audio}`;
    }
    return null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
}

export async function askAIAssistant(question: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: question,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
        systemInstruction:
          "أنت مساعد ذكي في تطبيق 'الرياضيات والطب'. تجيب على أسئلة الطلاب باللغة العربية حول العلاقة بين الرياضيات والطب، وتشرح المعادلات بأسلوب مبسط مع أمثلة. كن ودوداً ومشجعاً كمعلم.",
      },
    });
    return response.text || "عذراً، لم أتمكن من الإجابة في الوقت الحالي.";
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي.";
  }
}

export async function searchScientistInfo(query: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `ابحث عن معلومات حول العالم التالي وإسهاماته في ربط الرياضيات بالطب: ${query}`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction:
          "قدم ملخصاً قصيراً باللغة العربية عن إسهامات هذا العالم في الرياضيات والطب بناءً على أحدث المعلومات.",
      },
    });
    return response.text || "لا توجد معلومات متاحة حالياً.";
  } catch (error) {
    console.error("Search Error:", error);
    return "حدث خطأ أثناء البحث.";
  }
}

export async function generateMedicalImage(
  prompt: string,
  size: "1K" | "2K" | "4K" = "1K",
  modelType: "pro" | "flash" = "pro",
): Promise<string | null> {
  try {
    const model =
      modelType === "pro"
        ? "gemini-3-pro-image-preview"
        : "gemini-3.1-flash-image-preview";
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: `صورة طبية علمية توضح: ${prompt}` }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: size,
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
}

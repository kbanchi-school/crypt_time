import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const fetchRandomMessage = async (stage: number = 1): Promise<string> => {
  if (!ai) {
    if (stage === 2) return "こんにちは";
    if (stage === 3) return "Hello World";
    return "暗号化の技術はインターネットの安全を守っています。";
  }

  let prompt = "";
  if (stage === 1) {
    prompt = "日本語で、テクノロジーや自然に関する短くて面白い雑学を1つ教えてください。20文字から30文字程度で、句読点を含みます。";
  } else if (stage === 2) {
    prompt = "日本語のひらがなだけで、子供向けの面白いなぞなぞや挨拶文を1つ作ってください。空白は含めず、20文字以内にしてください。";
  } else if (stage === 3) {
    prompt = "Write a short, interesting fact in English about computers, space, or nature. Keep it simple and under 8 words.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (stage === 2) return "きょうはいいてんきですね";
    if (stage === 3) return "Security is important";
    return "秘密の鍵は誰にも渡してはいけません。";
  }
};

export const explainEncryption = async (method: string): Promise<string> => {
  if (!ai) {
    return `${method}は、古くから使われているシンプルな暗号化方式です。`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `暗号化方式「${method}」について、小学生でもわかるように50文字以内で説明してください。`,
    });
    return response.text.trim();
  } catch (error) {
    return "情報を守るための特別な変換ルールです。";
  }
};
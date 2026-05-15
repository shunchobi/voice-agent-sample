import OpenAI from "openai";

export class OpenAIService {
    getClient(): OpenAI {
        const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
        if (!OPENAI_API_KEY) {
            throw Error("OPENAI_API_KEY が設定されていません。");
        }
        return new OpenAI({ apiKey: OPENAI_API_KEY })
    }
}
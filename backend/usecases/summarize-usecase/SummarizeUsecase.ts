import { OpenAIService } from "../../services/openai-service";
import { ApiResult } from "../ApiResult";
import { SummarizeRequest } from "./SummarizeRequest";
import { SummarizeResponse } from "./SummarizeResponse";

export class SummarizeUsecase {
    openaiService: OpenAIService;
    constructor() {
        this.openaiService = new OpenAIService();
    }

    async executeAsync(reques: SummarizeRequest): Promise<ApiResult<SummarizeResponse>> {
        try {
            const client = this.openaiService.getClient();

            const inputText = `以下の文章を要約してください。\n\n${reques.context}`;
            const response = await client.responses.create({
                input: inputText,
                model: 'gpt-4.1-mini',
            });

            return {
                success: true,
                message: "要約に成功しました。",
                data: new SummarizeResponse({ value: response.output_text }),
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.message || "要約に失敗しました。",
                data: null,
            }
        }
    }
}
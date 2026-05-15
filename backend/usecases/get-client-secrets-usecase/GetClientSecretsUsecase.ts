import { OpenAIService } from "../../services/openai-service";
import { ApiResult } from "../ApiResult";
import { GetClientSecretsRequest } from "./GetClientSecretsRequest"
import { GetClientSecretsResponse } from "./GetClientSecretsResponse"

export class GetClientSecretsUsecase {
    openaiService: OpenAIService;
    constructor() {
        this.openaiService = new OpenAIService();
    }

    async executeAsync(reques: GetClientSecretsRequest): Promise<ApiResult<GetClientSecretsResponse>> {
        try {
            const client = this.openaiService.getClient();
            const clientSecret = await client.realtime.clientSecrets.create({
                session: {
                    type: 'realtime',
                    model: 'gpt-realtime-mini',
                    audio: { output: { voice: 'marin' } }
                }
            });

            console.log("client_secret: ", clientSecret);

            return {
                success: true,
                message: "シークレットキー取得に成功しました。",
                data: new GetClientSecretsResponse({ value: clientSecret.value }),
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.message || "シークレットキー取得に失敗しました。",
                data: null,
            }
        }
    }
}
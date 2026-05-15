import { ApiResult } from "../ApiResult";
import { GetClientSecretsRequest } from "./GetClientSecretsRequest"
import {GetClientSecretsResponse} from "./GetClientSecretsResponse"

export class GetClientSecretsUsecase{
    static async executeAsync(reques: GetClientSecretsRequest): Promise<ApiResult<GetClientSecretsResponse>> {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        
        return {
            success: true,
            message: "成功しました",
            data: new GetClientSecretsResponse({value: "client_secrets です。"}),
        }
    }
}
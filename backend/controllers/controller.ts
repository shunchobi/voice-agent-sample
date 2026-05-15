import { FastifyRequest, FastifyReply } from 'fastify'
import { GetClientSecretsUsecase } from '../usecases/get-client-secrets-usecase/GetClientSecretsUsecase';
import { GetClientSecretsRequest } from '../usecases/get-client-secrets-usecase/GetClientSecretsRequest';
import { SummarizeRequest } from '../usecases/summarize-usecase/SummarizeRequest';
import { SummarizeUsecase } from '../usecases/summarize-usecase/SummarizeUsecase';

export const controller = {
    getClientSecret: async (fastifyRequest: FastifyRequest, reply: FastifyReply) => {
        const request = new GetClientSecretsRequest();
        const usecase = new GetClientSecretsUsecase();
        const result = await usecase.executeAsync(request)
        reply.code(200).send(result);
    },
    summarize: async (fastifyRequest: FastifyRequest<{ Body: { message: string } }>, reply: FastifyReply) => {
        const request = new SummarizeRequest({ context: fastifyRequest.body.message });
        const usecase = new SummarizeUsecase();
        const result = await usecase.executeAsync(request)
        reply.code(200).send(result);
    }
}
import {FastifyRequest, FastifyReply} from 'fastify'
import { GetClientSecretsUsecase } from '../usecases/get-client-secrets-usecase/GetClientSecretsUsecase';
import { GetClientSecretsRequest } from '../usecases/get-client-secrets-usecase/GetClientSecretsRequest';

export const controller = {
    getClientSecret: async(fastifyRequest: FastifyRequest, reply: FastifyReply) => {
        const request = new GetClientSecretsRequest();
        const usecase = new GetClientSecretsUsecase();
        const result = await usecase.executeAsync(request)
        reply.code(200).send(result);
    }

}
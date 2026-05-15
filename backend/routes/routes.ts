import { FastifyPluginAsync } from 'fastify'
import { controller } from '../controllers/controller';

const routes: FastifyPluginAsync = async (app) => {
    app.get('/client-secrets', controller.getClientSecret);
}

export default routes;
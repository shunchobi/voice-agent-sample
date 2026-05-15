import { FastifyPluginAsync } from 'fastify'
import { controller } from '../controllers/controller';

const routes: FastifyPluginAsync = async (app) => {
    app.get('/client-secrets', controller.getClientSecret);
    app.post('/summarize', controller.summarize)
}

export default routes;
import { FastifyInstance } from 'fastify';
import { findJourneys } from './journey.service';
import { getJourneySchema } from './journey.schema';

export async function journeyModule(app: FastifyInstance) {
  app.get('/journey', { schema: getJourneySchema }, async (req, reply) => {
    const { from, to } = req.query as { from: string; to: string };

    try {
      const results = await findJourneys(from, to);
      
      return {
        journeys: results
      };
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({ error: 'Internal Server Error' });
    }
  });
}
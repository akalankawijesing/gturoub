import { FastifyInstance } from "fastify";
import { getRouteByCode, getRouteStops } from "./routes.service.js";
import { getRouteSchema, getRouteStopsSchema } from "./routes.schema.js";

export async function routesModule(app: FastifyInstance) {
  app.get("/routes/:id", { schema: getRouteSchema }, async (req, reply) => {
    const { id } = req.params as { id: string };

    const routeData = await getRouteByCode(id);

    return {
      status: "ok",
      data: routeData,
    };
  });

  app.get(
    "/routes/:id/stops",
    { schema: getRouteStopsSchema },
    async (req, reply) => {
      const { id } = req.params as { id: string };

      const routeData = await getRouteStops(id);

      return {
        status: "ok",
        data: routeData,
      };
    },
  );
}

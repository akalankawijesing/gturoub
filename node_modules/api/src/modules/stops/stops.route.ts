import { FastifyInstance } from "fastify";
import { getRoutesByStopId, getRoutesByStopName, getStopsById } from "./stops.service";
import { getStopsRoutesSchema, getStopsSchema } from "./stops.schema";

export async function stopsModule(app: FastifyInstance) {
  app.get("/stops/:id", { schema: getStopsSchema }, async (req, reply) => {
    const { id } = req.params as { id: number };

    const stopsData = await getStopsById(id);

    return {
      status: "ok",
      data: stopsData,
    };
  });

    app.get("/stops/:id/routes", { schema: getStopsRoutesSchema }, async (req, reply) => {
    const { id } = req.params as { id: number };

    const stopsData = await getRoutesByStopId(id);

    return {
      status: "ok",
      data: stopsData,
    };
  });
}



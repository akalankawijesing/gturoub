import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import { routesModule } from "./modules/routes/routes.route";
import { stopsModule } from "./modules/stops/stops.route";
import { journeyModule } from "./modules/journey/journey.route";

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: "info",
      transport:
        process.env.NODE_ENV === "development"
          ? {
              target: "pino-pretty",
            }
          : undefined,
    },
  });

  await app.register(routesModule, { prefix: "/api" });
  await app.register(stopsModule, { prefix: "/api" });
  app.register(journeyModule, { prefix: "/api" });

  await app.register(cors);
  await app.register(helmet);
  console.log(app.printRoutes());
  return app;
}

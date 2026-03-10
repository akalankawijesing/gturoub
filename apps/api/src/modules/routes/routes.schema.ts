import { property } from "zod";
import { required } from "zod/mini";

export const getRouteSchema = {
  params: {
    type: "object",
    properties: {
      id: { type: "string" },
    },
    required: ["id"],
  },
  response: {
    200: {
      type: "object",
      properties: {
        status: { type: "string" },
        data: {
          type: "object",
          properties: {
            route_id: { type: "string" },
            stops: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  sequence: { type: "integer" },
                  fare: { type: "string" }, // Prisma Decimal comes as string
                  name_en: { type: "string" },
                  name_si: { type: "string", nullable: true },
                },
              },
            },
          },
        },
      },
    },
  },
};

export const getRouteStopsSchema = {
  params: {
    type: "object",
    properties: {
      id: { type: "string" },
    },
    required: ["id"],
  },
};

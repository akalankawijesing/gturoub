export const getJourneySchema = {
  querystring: {
    type: "object",
    required: ["from", "to"],
    properties: {
      from: { type: "string" },
      to: { type: "string" },
    },
  },
  response: {
    200: {
      type: "object",
      properties: {
        journeys: {
          type: "array",
          items: {
            type: "object",
            properties: {
              buses: { type: "array", items: { type: "string" } },
              stops: { type: "array", items: { type: "string" } },
              fare: { type: "number" },
            },
          },
        },
      },
    },
    500: {
      type: "object",
      properties: {
        error: { type: "string" },
        message: { type: "string" },
      },
    },
    404: {
      type: "object",
      properties: {
        error: { type: "string" },
      },
    },
  },
};

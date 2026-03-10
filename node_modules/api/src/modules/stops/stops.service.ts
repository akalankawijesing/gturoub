import { prisma } from "@repo/api-db";

export const getStopsById = async (id: number) => {
  const route = await prisma.stop.findUnique({
    where: { id },
  });

  if (!route) return null;

  return {
    stop_id: route.id,
    name_en: route.stopNameEn,
    name_si: route.stopNameSi,
  };
};
export const getRoutesByStopName = async (stopName: string) => {
  const stopEntries = await prisma.routeStop.findMany({
    where: {
      stop: {
        stopNameEn: {
          equals: stopName,
          mode: "insensitive", // Makes "minuwangoda" match "Minuwangoda"
        },
      },
    },
    select: {
      route: {
        select: {
          routeCode: true,
        },
      },
    },
  });

  // Extract the route codes and remove duplicates
  const routeCodes = stopEntries.map((entry) => entry.route.routeCode);
  return [...new Set(routeCodes)];
};

export const getRoutesByStopId = async (stopId: number) => {
  // Find the stop and "include" the routes it belongs to via the join table
  const stopData = await prisma.stop.findUnique({
    where: { id: stopId },
    include: {
      routeStops: {
        include: {
          route: true,
        },
      },
    },
  });

  if (!stopData) return null;

  // Map to get a clean list of route codes: ["001-001-245", "005-002-176"]
  const routeCodes = stopData.routeStops.map((rs) => rs.route.routeCode);

  return {
    stop_id: stopData.id,
    name_en: stopData.stopNameEn,
    name_si: stopData.stopNameSi,
    routes: routeCodes,
  };
};

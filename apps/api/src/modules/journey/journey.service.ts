import { prisma } from '@repo/api-db';

export const findJourneys = async (from: string, to: string) => {
  const routes = await prisma.route.findMany({
    where: {
      AND: [
        { routeStops: { some: { stop: { stopNameEn: { equals: from, mode: 'insensitive' } } } } },
        { routeStops: { some: { stop: { stopNameEn: { equals: to, mode: 'insensitive' } } } } },
      ],
    },
    include: {
      routeStops: {
        include: { stop: true },
        orderBy: { stopSequence: 'asc' } // Critical for the "stops" list order
      },
    },
  });

  return routes.map((route) => {
    const stops = route.routeStops;
    const fromIndex = stops.findIndex(rs => rs.stop.stopNameEn.toLowerCase() === from.toLowerCase());
    const toIndex = stops.findIndex(rs => rs.stop.stopNameEn.toLowerCase() === to.toLowerCase());

    // Only return if "from" stop appears before "to" stop
    if (fromIndex !== -1 && toIndex !== -1 && fromIndex < toIndex) {
      // Slice the stops array to get everything from 'from' to 'to' (inclusive)
      const journeyStops = stops.slice(fromIndex, toIndex + 1);

      return {
        bus: route.routeCode,
        from: stops[fromIndex].stop.stopNameEn,
        to: stops[toIndex].stop.stopNameEn,
        stops: journeyStops.map(js => js.stop.stopNameEn),
        // Calculate fare difference
        fare: Math.abs(Number(stops[toIndex].fare) - Number(stops[fromIndex].fare)),
      };
    }
    return null;
  }).filter(Boolean);
};
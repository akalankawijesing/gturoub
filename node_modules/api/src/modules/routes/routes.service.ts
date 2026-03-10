import { prisma } from '@repo/api-db';

export const getRouteByCode = async (routeCode: string) => {
  const route = await prisma.route.findUnique({
    where: { routeCode },
    include: {
      routeStops: {
        orderBy: { stopSequence: 'asc' },
        include: { stop: true },
      },
    },
  });

  if (!route) return null;

  return {
    route_id: route.routeCode,
    stops: route.routeStops.map((rs) => ({
      sequence: rs.stopSequence,
      // If fare is Prisma.Decimal, .toNumber() or .toString() helps JSON serialization
      fare: rs.fare ? Number(rs.fare) : 0, 
      name_en: rs.stop.stopNameEn,
      name_si: rs.stop.stopNameSi,
    })),
  };
};

export const getRouteStops = async (routeCode: string) => {
  const route = await prisma.route.findUnique({
    where: { routeCode },
    include: {
      routeStops: {
        orderBy: { stopSequence: 'asc' },
        include: { stop: true },
      },
    },
  });

  if (!route) return null;

  return {
    stops: route.routeStops.map((rs) => ({
      sequence: rs.stopSequence,
      name_en: rs.stop.stopNameEn,
      name_si: rs.stop.stopNameSi,
    })),
  };
};
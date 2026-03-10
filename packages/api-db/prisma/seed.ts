import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { Prisma } from "../generated/prisma/client"; // Added for Decimal type
import fs from 'fs'
import path from 'path'
import pg from 'pg';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
}

async function main() {
  console.log("🚀 SEED STARTED")

  const filePath = path.join(__dirname, 'data', '001-001-245.json')
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const rawData = fs.readFileSync(filePath, 'utf-8')
  const routeData = JSON.parse(rawData)

  // 1️⃣ Upsert Route
  // Force route_id to string in case JSON has it as a number
  const route = await prisma.route.upsert({
    where: { routeCode: String(routeData.route_id) },
    update: {},
    create: {
      routeCode: String(routeData.route_id),
    },
  })

  console.log(`✅ Route: ${route.routeCode} (Internal ID: ${route.id})`)

  // 2️⃣ Insert Stops + RouteStops
  for (const stop of routeData.stops) {
    const normalizedName = normalize(stop.stop_name_en)

    // Upsert Stop (global registry)
    const dbStop = await prisma.stop.upsert({
      where: { normalizedName },
      update: {},
      create: {
        stopNameEn: stop.stop_name_en,
        stopNameSi: stop.stop_name_si || null,
        normalizedName,
      },
    })

    // Insert RouteStop (ordered relation)
    // Note: Use Decimal wrapper for the fare field
    await prisma.routeStop.upsert({
      where: {
        routeId_stopSequence: {
          routeId: route.id,
          stopSequence: Number(stop.sequence),
        },
      },
      update: {
        fare: stop.fare ? new Prisma.Decimal(stop.fare) : null,
      },
      create: {
        routeId: route.id,
        stopId: dbStop.id,
        stopSequence: Number(stop.sequence),
        fare: stop.fare ? new Prisma.Decimal(stop.fare) : null,
      },
    })
  }

  console.log('🎉 Full route seeded successfully.')
}

main()
  .catch((e) => {
    console.error("❌ Seed Error:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
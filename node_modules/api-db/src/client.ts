import "dotenv/config";
import pg from 'pg';
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;

// 1. Setup the Connection Pool
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 2. Setup Global Singleton (Prevents "too many clients" errors in dev)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma || 
  new PrismaClient({ 
    adapter, // Use the driver adapter here
    log: ['query', 'info', 'warn', 'error'] 
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
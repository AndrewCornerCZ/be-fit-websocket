process.env.DATABASE_URL = "postgresql://neondb_owner:npg_ubTgROZs3cd9@ep-restless-cherry-agtgn3ue-pooler.c-2.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

import { PrismaClient } from '@prisma/client';
export const prisma = new PrismaClient();

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
process.env.DATABASE_URL = "postgresql://user:password@localhost:5432/mydb";
const client_1 = require("@prisma/client");
exports.prisma = new client_1.PrismaClient();

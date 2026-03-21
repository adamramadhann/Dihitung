// import "dotenv/config";
// import pg from "pg"; // Tambahkan import ini
// import { PrismaPg } from "@prisma/adapter-pg";
// import { PrismaClient } from "../../generated/prisma/client";

// const connectionString = `${process.env.DATABASE_URL}`;

// // 1. Buat pool koneksi terlebih dahulu
// const pool = new pg.Pool({ connectionString });
// // 
// // 2. Masukkan pool ke dalam adapter
// const adapter = new PrismaPg(pool);

// // 3. Masukkan adapter ke client
// const prisma = new PrismaClient({ adapter });

// export { prisma };
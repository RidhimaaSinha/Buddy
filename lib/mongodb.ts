
import mongoose from "mongoose";
const MONGO_URI = process.env.MONGO_URI || "";

if (!MONGO_URI) {
  throw new Error("Please define the MONGO_URI environment variable inside .env.local");
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially during API Route usage.
 */

const globalMongoose = global as typeof globalThis & {
  mongoose: { 
    conn: typeof mongoose | null; 
    promise: Promise<typeof mongoose> | null 
    };
};

const cached = (globalMongoose.mongoose ??= { conn: null, promise: null });

// connects to the MongoDB database using Mongoose and caches the connection for future use. 
// checks if a cached connection exists,if not, it creates a new connection using provided
//  MONGO_URI. The connection is then returned for use in the application.

export async function connectDB() {
  if (cached.conn) return cached.conn;
  cached.promise ??= mongoose.connect(MONGO_URI!);
  cached.conn = await cached.promise;
  return cached.conn;
}
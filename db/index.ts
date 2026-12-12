// // import dns from "node:dns";

// // dns.setServers(["8.8.8.8", "1.1.1.1"]);

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not set in .env.local");
}

const globalForMongo = globalThis as unknown as { _mongoClient?: MongoClient };

export const client = globalForMongo._mongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo._mongoClient = client;
}

export const db = client.db("sample_mflix");

// import { MongoClient } from "mongodb";

// const DB_OPTIONS = {};
// const MONGODB_URI = process.env.MONGODB_URI || "";
// export const client = new MongoClient(MONGODB_URI, DB_OPTIONS);
// export const db = client.db("sample_mflix");
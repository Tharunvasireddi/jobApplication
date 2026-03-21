import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const mongoUrl = process.env.MONGO_URL;
if (!mongoUrl) {
  throw new Error("MONGO_URL is not defined");
}

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
  mongoClientPromise?: Promise<MongoClient>;
};

const mongoClient = globalForMongo.mongoClient ?? new MongoClient(mongoUrl);
const mongoClientPromise =
  globalForMongo.mongoClientPromise ?? mongoClient.connect();

if (!globalForMongo.mongoClient) {
  globalForMongo.mongoClient = mongoClient;
  globalForMongo.mongoClientPromise = mongoClientPromise;
}

const db = (await mongoClientPromise).db();

export const auth = betterAuth({
  database: mongodbAdapter(db, { client: mongoClient }),
  emailAndPassword: {
    enabled: true,
  },
});

export async function getSession() {
  const result = await auth.api.getSession({
    headers: await headers(),
  });
  return result;
}

export async function signOut() {
  const result = await auth.api.signOut({
    headers: await headers(),
  });
  if (result.success) {
    redirect("/signin");
  }
}

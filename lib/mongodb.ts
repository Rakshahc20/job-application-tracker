import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;

if (!uri) {
  throw new Error("Missing MONGODB_URI");
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  const globalWithMongo = global as typeof globalThis & {
    _mongo?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongo) {
    client = new MongoClient(uri);
    globalWithMongo._mongo = client.connect();
  }

  clientPromise = globalWithMongo._mongo;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default clientPromise;
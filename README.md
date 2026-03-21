This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## 🐞 Error I Faced & What I Learned

### ❌ Error

`MongoTopologyClosedError: Topology is closed`

---

### 🤔 Why This Happens

This error occurs when the MongoDB connection is **closed or not properly initialized**, but your application is still trying to use it.

In simple terms:

> You're trying to use the database after it has already been disconnected.

---

### 🔍 Common Causes

* Multiple database connections being created
* Connection not reused properly
* Using a closed MongoDB client
* Hot reload issues in development (especially in Next.js)

---

### ✅ Solution

I fixed this by **caching the MongoDB connection globally**, so it doesn't reconnect every time.

```ts
import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
  mongoClientPromise?: Promise<MongoClient>;
};

const uri = process.env.MONGO_URI!;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!globalForMongo.mongoClientPromise) {
  client = new MongoClient(uri, options);
  globalForMongo.mongoClient = client;
  globalForMongo.mongoClientPromise = client.connect();
}

clientPromise = globalForMongo.mongoClientPromise;

export default clientPromise;
```

---

### 💡 Key Learning

* Always reuse database connections instead of creating new ones
* Use `globalThis` to persist connections during development
* Avoid unnecessary reconnects to prevent crashes and performance issues

---

### 🚀 Takeaway

Efficient connection handling is critical in backend development.
A small mistake like this can crash your app or slow it down significantly.

## 🔌 Handling Database Connection Failures

### 🤔 Problem

After establishing a MongoDB connection, a question arises:

> What happens if the database connection dies later?
> How does the application know whether the connection is still alive?

---

### ⚡ Key Insight

In this configuration, there is **no explicit code to check or re-establish the connection** — and that is intentional.

MongoDB’s Node.js driver internally manages:

* Connection pooling
* Automatic reconnection
* Retry mechanisms

---

### 🔍 How It Works Internally

* When the app starts, a single connection is created and cached
* MongoDB maintains a **connection pool**
* If a connection drops:

  * The driver automatically attempts to reconnect
  * No manual intervention is required in most cases

---

### ❌ What Happens If Connection Fails Completely?

If MongoDB is unavailable (e.g., server down):

* Database operations will throw errors such as:

  * `MongoNetworkError`
  * `MongoTopologyClosedError`

---

### ✅ Recommended Approach

Instead of manually checking connection health, handle errors at the operation level:

```ts
try {
  const client = await mongoClientPromise;
  const db = client.db("your-db-name");

  const data = await db.collection("users").find().toArray();
} catch (error) {
  console.error("Database error:", error);
}
```

---

### 🔄 Optional: Manual Connection Check (Rare Use Case)

```ts
await client.db("admin").command({ ping: 1 });
```

* Sends a lightweight request to verify the connection
* Generally not required for standard applications

---

### 🚫 What to Avoid

* ❌ Creating a new connection on every request
* ❌ Manually checking connection status repeatedly
* ❌ Closing and reopening connections unnecessarily

These practices can lead to:

* Performance issues
* Increased errors
* Unstable applications

---

### 💡 Key Takeaways

* MongoDB driver handles reconnection automatically
* Use a **single shared connection** across the app
* Focus on **error handling**, not connection checking
* Keep the architecture simple and efficient

---

### 🚀 Final Thought

Reliable backend systems are built by trusting well-designed tools and handling failures gracefully — not by over-engineering connection checks.


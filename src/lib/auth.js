import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db();

export const auth = betterAuth({
     emailAndPassword:{
        enabled:true
    },
    user: {
    additionalFields: {
      phone: {
        type: "string",
        required: false,
      },
      role: {
        type: "string",
        required: true,
        defaultValue: "user", // "user" | "doctor" | "admin"
      },
      isDoctorApproved: {
        type: "boolean",
        required: false,
        defaultValue: false,
      },
    },
  },

  database: mongodbAdapter(db, {
    client,
  }),
});
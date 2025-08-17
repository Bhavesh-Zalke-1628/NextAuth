import mongoose from "mongoose";

let isConnected = false; // global connection flag
console.log(process.env.MONGO_URI)
export async function dbConnect() {
    if (isConnected) {
        console.log("✅ Using existing MongoDB connection");
        return;
    }

    try {
        if (!process.env.MONGO_URI) {
            throw new Error("❌ MONGO_URI not defined in .env.local");
        }

        const db = await mongoose.connect(process.env.MONGO_URI);

        isConnected = !!db.connections[0].readyState;
        console.log("🚀 Database connected successfully");
    } catch (error) {
        console.error("❌ Database connection error:", error);
        throw error;
    }
}

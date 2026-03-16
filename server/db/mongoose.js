import mongoose from "mongoose";
import { createAdmin } from "../utils/createAdmin.js";

export function connectDB() {
    const db = mongoose.connect(process.env.MONGO_URI, { dbName: process.env.DB_NAME }).then(() => {
        console.log("Connected to mongoDB: ", process.env.DB_NAME)
        createAdmin()
    })
        .catch(err => console.error("Connection error", err))
}
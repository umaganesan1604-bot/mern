
import mongoose from "mongoose";

export const connectTestDB = async () => {
    const mongoURI = process.env.TEST_MONGO_URI;

    if (!mongoURI) {
        throw new Error("TEST_MONGO_URI is missing");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("Test database connected");
};

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("Test database disconnected");
};

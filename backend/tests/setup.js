import mongoose from "mongoose";

export const connectTestDB=async ()=>{
    // await mongoose.connect("mongodb://localhost:27017/pdai");
 const mongoURI=process.env.MONGO_URI;

 if(!mongoURI){
    throw new Error("MONGO_URI is missing");
 }
 await mongoose.connect(mongoURI,{
    serverSelectionTimeoutMS:10000
 });

console.log("Test database connected");
};

//clear test datab

export const clearTestDB=async ()=>{
    await mongoose.connection.dropDatabase();
};
 
//disconnect

export const closeTestDB = async () =>{
    await mongoose.disconnect();

    console.log("Test database disconnected");
};
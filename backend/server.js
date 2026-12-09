import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);
import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { createServer } from "node:http";
import {Server} from "socket.io";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT;
//create http server
const server=createServer(app);

//attach socket.io to http server
const io=new Server(server,{
    cors:{
         origin:process.env.CLIENT_URL,//["http://localhost:5173",
                                       //"http://localhost:5174"],
        credentials:true
    }
});
//check jwt before allowing connection
io.use(socketAuth);

//when frontend connects
io.on("connection",(socket)=>{
    console.log("User Connected:",socket.id);

    //when frontend desconnects
    socket.on("disconnect",()=>{
        console.log("User disconnected");
    });
}); 
async function startServer() {
    await connectDB();

    server.listen(PORT,"0.0.0.0",()=>{
        console.log("Server is running on port "+PORT);
    });
}
startServer();
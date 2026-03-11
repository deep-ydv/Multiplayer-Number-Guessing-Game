import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();

/* create http server */
const httpServer = createServer(app);

/* attach socket.io */
const io = new Server(httpServer, {
  cors: {
    origin: "https://guess100.vercel.app",
    methods: ["GET", "POST"]
  }
});
let count=0;
/* socket connection */
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

 socket.on("create-room",(roomCode)=>{
  socket.join(roomCode);
  console.log("Room created:", roomCode);
 })

 socket.on("join-room", (roomCode) => {

  const room = io.sockets.adapter.rooms.get(roomCode);

  const roomSize = room ? room.size : 0;
  // console.log("curr-roomsize-",roomSize);
  socket.broadcast.to(roomCode).emit("opponent-join",roomCode);

  socket.emit("player-count",roomSize);
  

  if (roomSize >= 2) {
    
    return;
  }

  socket.join(roomCode);

  console.log("User joined room:", roomCode);

  io.to(roomCode).emit("room-joined", roomCode);

});

   socket.on("send-message", ({roomCode, message}) => {

    io.to(roomCode).emit("receive-message", message);

  });

  io.emit("total-players",io.engine.clientsCount)




  //send player numbers

  socket.on("send-number", (roomCode) => {
    console.log("inside send-number");
    count++;
    if (count==2) {
  
      // send only to this player
      io.to(roomCode).emit("start-game");
      count=0;
  
    }
  
  });
  socket.on("player-data", ({ roomCode, value, name }) => {

    // send data to opponent only
    socket.broadcast.to(roomCode).emit("opponent-data",{value,name});
  
  });

 socket.on("send-winner",({winner,opponent,roomCode})=>{
    console.log("inside winner ");
    io.to(roomCode).emit("recieve-winner",{winner,opponent});
  })
  socket.on("turn-change-sender",(roomCode)=>{
    console.log("inside turn changer");
    socket.broadcast.to(roomCode).emit("turn-change-reciever");
  })





  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  io.emit("total-players",io.engine.clientsCount)

  });
 
});

/* start server */
httpServer.listen(5000, () => {
  console.log("Server listening on port 5000");
});
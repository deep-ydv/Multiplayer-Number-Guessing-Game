import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");
const socket = io("http://192.168.1.11:5000"); // for mobile


export default socket;
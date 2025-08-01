import { WebSocketServer } from "ws";

interface Room {
    socket : WebSocket[]
}

const rooms : Record<string,Room> = {};


const wss = new WebSocketServer({port : 3001});

wss.on("connection",(ws) => {
    
})
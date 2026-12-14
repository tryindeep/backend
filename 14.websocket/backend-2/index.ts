import { WebSocketServer , WebSocket} from "ws"

const wss = new WebSocketServer({port : 8080});

wss.on('connection' , (ws : WebSocket) => {

    console.log("Connection Established");
    
    ws.on('message' , (data) => { 
        if(data.toString() === "ping"){
            ws.send("pong")
        }

    })

    ws.on('error',console.error);
    
})



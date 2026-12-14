import { useEffect, useRef, useState } from "react";
import "./index.css";



export function App() {
  const [ socket , setSocket ] = useState();
  const inputRef = useRef()


  function sendMessage(){
    if(!socket)  return ;

    const message = inputRef.current.value;
    //@ts-ignore
    socket.send(message)
  }
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);

    ws.onmessage = (event) => {
      alert(event.data)
    } 
  },[])


  return (
    <div>
      <input ref={inputRef} placeholder="Send Message..." /> 
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;

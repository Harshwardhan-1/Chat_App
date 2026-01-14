import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import './ChatPage.css';
import {io} from 'socket.io-client';
export default function ChatPage(){
  const [message,setMessage]=useState('');
  const [messages,setMessages]=useState([]);
  const [socket,setSocket]=useState(null);
  const location=useLocation();
  const user=location.state?.user;

useEffect(()=>{
const newSocket=new io('http://localhost:3000',{withCredentials:true});  
setSocket(newSocket);
newSocket.on('recieve-message',(data)=>{
  setMessages((prev)=>[...prev,data]);
});

return ()=>newSocket.close();
},[])

const send=()=>{
  socket.emit('send-message',{
    to:user._id,
    text:message,
  });
  setMessages((prev) => [
    ...prev,
    { from: "me", text: message },
  ]);
  setMessage('');
}



  return(
    <>
   
   <div className="chat-container">
      {/* HEADER */}
      <div className="chat-header">
        <div className="avatar">{user?.name?.charAt(0)}</div>
        <div>
          <h3>{user?.name}</h3>
          <span className="status">online</span>
        </div>
      </div>

      {/* MESSAGES */}
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.from === "me" ? "sent" : "received"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
    </>
  );
}
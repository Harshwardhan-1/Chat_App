import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';

export const setUpSocket=(server:any)=>{
  const io=new Server(server,{
    cors:{
      origin:'http://localhost:5173',
      credentials:true,
    },
  });
const users = new Map<string, string>(); 
io.on('connection',(socket)=>{
  console.log('socket connected',socket.id);
  const cookie=socket.request.headers.cookie;
  if(!cookie){
    return;
  }
  const token=cookie.split('token=')[1];
  if(!token){
    return;
  }

  //meri id or socket id
  try{
    const decoded:any=jwt.verify(token,process.env.JWT_SECRET!);
    const myUserId=decoded.userId;
    users.set(myUserId,socket.id);

    socket.on('send-message',({to,text})=>{
      const recievedSocket=users.get(to);
      if(recievedSocket){
        io.to(recievedSocket).emit('recieve-message',{
          from:myUserId,
          text,
        });
      }
      
    });
    socket.on('disconnect',()=>{
      users.delete(myUserId);
      console.log('userDisconnected',myUserId);
    })
  }catch(err){
    console.log('invalid token');
  }
})
}
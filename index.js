import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server  = createServer(app);
const io = new Server(server);

app.use(express.static('public'));

app.get('/',(req,res)=>{
  res.sendFile('index.html')
})

io.on('connection',(socket)=>{
  console.log('a user is connected with id ', socket.id);
  socket.on('message',(msg)=>{
    console.log(msg);
    io.emit('message',msg)
  })

  socket.on('disconnect',(socket)=>{
    console.log('user with id ' + socket.id + ' is disconnected');
    
  })
})

server.listen(3000,()=>{
  console.log('server is running at port 3000')
})
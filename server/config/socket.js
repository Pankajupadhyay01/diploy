const User = require('../models/User');
const axios = require('axios');

const connectedUsers = new Map();

const handleConnection = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinUser', async (userData) => {
      const { userId, username, email } = userData;
      connectedUsers.set(userId, socket.id);
      socket.userId = userId;
      console.log('User joined:', userId);
    });

    socket.on('broadcastMessage', async (data) => {
      console.log('SERVER: Received broadcastMessage:', data);
      try {
      
        const response = await axios.post('http://localhost:5000/api/messages/group', {
          sender: data.sender,
          content: data.content
        });
        
        console.log('SERVER: Message saved to DB');
        io.emit('newMessage', response.data);
        console.log('SERVER: Message broadcasted');
      } catch (error) {
        console.error('SERVER ERROR:', error.message);
   
        io.emit('newMessage', data);
      }
    });

    socket.on('disconnect', () => {
      if (socket.userId) {
        connectedUsers.delete(socket.userId);
      }
    });
  });
};

module.exports = { handleConnection };
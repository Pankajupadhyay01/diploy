import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { getMessages } from '../lib/Apis';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    
    newSocket.on('connect', () => {
      console.log('Socket connected');
      setSocket(newSocket);
      loadMessages();
    });

    newSocket.on('newMessage', (message) => {
      console.log('CLIENT: Message received from server:', message);
      setMessages(prev => [...prev, message]);
    });

    return () => newSocket.close();
  }, []);

  const loadMessages = async () => {
    const msgs = await getMessages();
    setMessages(msgs);
  };

  const joinUser = (userData) => {
    if (socket) {
      socket.emit('joinUser', userData);
      setCurrentUser({ _id: userData.userId, username: userData.username });
    }
  };

  const sendMessage = (messageData) => {
    console.log('CLIENT: Sending message:', messageData);
    console.log('CLIENT: Sender ID type:', typeof messageData.sender);
    console.log('CLIENT: Sender ID length:', messageData.sender?.length);
    if (socket) {
      socket.emit('broadcastMessage', messageData);
    }
  };

  const addTestMessage = () => {
    const testMsg = { content: 'Test message', sender: 'test123' };
    setMessages(prev => [...prev, testMsg]);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return (
    <SocketContext.Provider value={{
      socket,
      messages,
      currentUser,
      joinUser,
      sendMessage,
      addTestMessage,
      clearMessages,
      loadMessages
    }}>
      {children}
    </SocketContext.Provider>
  );
};
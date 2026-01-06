import React, { useState, useEffect } from 'react'
import ChatInput from '../component/ChatInput'
import Modal from '../component/Modal'
import { useSocket } from '../context/SocketContext'

const ChatWindow = () => {
    const [isOpen, setIsOpen] = useState(true)
    const [isLogin, setIsLogin] = useState(() => {
        const userId = localStorage.getItem('userId');
        console.log('Retrieved userId from localStorage:', userId);
        return userId;
    });
    const { messages, joinUser, currentUser, addTestMessage, clearMessages } = useSocket();
    console.log('Messages count:', messages.length);
    console.log('Messages array:', messages);

    const testMessage = () => {
        console.log('Adding test message manually');
        addTestMessage();
    };

    const clearAllMessages = () => {
        console.log('Clearing all messages');
        clearMessages();
    };


    useEffect(() => {
        if (isLogin) {
            localStorage.setItem('userId', isLogin);
            joinUser({
                userId: isLogin,
                username: `User${isLogin.slice(-4)}`,
                email: `user${isLogin}@example.com`
            });
        }
    }, [isLogin, joinUser]);

    return (
        <div className='bg-white relative h-screen max-w-[1200px] mx-auto flex flex-col justify-end'>
            <div className='flex-1 overflow-y-auto p-4'>
                <div className='mb-2 text-sm text-gray-500'>Messages: {messages.length}</div>
                <button onClick={testMessage} className='mb-2 px-4 py-2 bg-green-500 text-white rounded mr-2'>Add Test Message</button>
                <button onClick={clearAllMessages} className='mb-2 px-4 py-2 bg-red-500 text-white rounded'>Clear Messages</button>
                <div className='mb-2 text-xs text-gray-400'>Current User: {currentUser?._id}</div>
                {messages.map((msg, index) => {
                     
                    const isMyMessage = currentUser && (msg.sender === currentUser._id || msg.sender?._id === currentUser._id);
                    const senderName = msg.sender?.username || `User${(msg.sender?._id || msg.sender)?.slice(-4)}`;
                    
                    console.log('Is my message:', isMyMessage);
                    console.log('Sender name:', senderName);
                    
                    return (
                        <div key={index} className={`mb-3 flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                isMyMessage
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-200 text-gray-800'
                                }`}>
                                <div className='text-xs opacity-75 mb-1'>
                                    Sent by {senderName}
                                </div>
                                <div>{msg.content}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className='absolute bottom-1 w-full'>
                {
                    !isLogin && <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} setIsLogin={setIsLogin} />
                }
                <ChatInput isLogin={isLogin} />
            </div>
        </div>
    )
}

export default ChatWindow
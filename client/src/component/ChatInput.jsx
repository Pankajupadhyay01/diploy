import React, { useState } from 'react'
import { FaPaperPlane } from "react-icons/fa";
import { useSocket } from '../context/SocketContext';

const ChatInput = ({ isLogin }) => {
    const [text, setText] = useState('');
    const { sendMessage } = useSocket();

    const send = () => {
        if (text.trim() && isLogin) {
            console.log('Sending message:', text);
            sendMessage({
                content: text,
                sender: isLogin
            });
            setText('');
        }
    };

    return (
        <section className='relative'>
            <input 
                className='w-full p-4 bg-gray-100 rounded-lg outline-none' 
                type="text" 
                placeholder='Type a message...' 
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
            />
            <button 
                className='absolute top-1/2 right-8 -translate-y-1/2 text-gray-600 hover:text-blue-500 cursor-pointer transition-colors'
                onClick={send}
                type="button"
            >
                <FaPaperPlane />
            </button>
        </section>
    )
}

export default ChatInput
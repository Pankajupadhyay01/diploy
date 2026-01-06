import React from 'react'
 
import { SocketProvider } from './context/SocketContext'
import ChatWindow from './ui/ChatWindow'

const App = () => {
  return (
    <SocketProvider>
      <div className='bg-black'>
        <ChatWindow />
      </div>
    </SocketProvider>
  )
}

export default App
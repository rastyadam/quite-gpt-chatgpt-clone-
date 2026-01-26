import React, { useEffect, useState, useRef } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/appcontext'
import Message from './message'

const ChatBox = () => { 
  const { selectedChat, theme } = useAppContext()
  const [messages, setMessages] = useState([]) 
  const scrollRef = useRef(null)

  useEffect(() => {
    console.log("DEBUG: selectedChat berubah nih!", selectedChat);
    if (selectedChat && selectedChat.messages) {
      console.log("DEBUG: Isi pesan baru:", selectedChat.messages);
      // GUNAKAN SPREAD OPERATOR [...] 
      // Agar React sadar ini adalah array baru dan memicu render ulang
      setMessages([...selectedChat.messages]) 
    } else {
      setMessages([])
    }
  }, [selectedChat])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className='flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40 dark:bg-black dark:text-white'>

      {/* chat message container */}
      <div 
        ref={scrollRef} 
        className='flex-1 mb-5 overflow-y-auto scrollbar-hide'
      >
        {messages.length === 0 && (
          <div className='h-full flex flex-col items-center justify-center gap-2 text-primary'>
            <img 
              src={theme === 'dark' ? assets.logo_full_dark : assets.logo_full} 
              alt="Logo"  
              className='w-full max-w-56 sm:max-w-68'
            />
            <p className='mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white'>
              Ask me anything.
            </p>
          </div>
        )}

        {/* PERBAIKAN KRUSIAL: Gunakan key yang pasti ada nilainya */}
        {messages.map((msg, index) => (
          <Message 
            key={msg._id || msg.id || `msg-${index}`} 
            message={msg} 
          />
        ))}
      </div>

      {/* prompt input box */}
      <form className="relative bg-white dark:bg-[#2e2e2e] p-2 rounded-lg shadow-md border border-gray-200 dark:border-none">
         <input 
            type="text" 
            placeholder="Type a message..." 
            className="w-full bg-transparent outline-none p-2"
         />
      </form>
    </div>
  )
}

export default ChatBox
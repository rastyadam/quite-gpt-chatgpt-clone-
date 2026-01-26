import React from 'react'
import { assets } from '../assets/assets'

const Message = ({ message }) => {
  console.log("Data pesan yang diterima:", message); 
  return (
    <div>
      {message.role === 'user' ? (
        /* Tampilan Pesan User (Kanan) */
        <div className='flex items-start justify-end my-4 gap-2'>
          <div className='flex flex-col gap-2 p-2 px-4 bg-slate-50 dark:bg-[#57317C]/30 border border-[#80609f]/30 rounded-md max-w-2xl'>
            <p className='text-sm dark:text-white'>{message.content}</p>
            <span className='text-xs text-gray-400'>{new Date(message.timestamp).toLocaleString()}</span>
          </div>
          <img src={assets.user_icon} alt="User" className='w-8 rounded-full' />
        </div>
      ) : (
        /* Tampilan Pesan AI/Bot (Kiri) */
        <div className='flex items-start justify-start my-4 gap-2'>
          {/* Tambahkan ikon AI di sini jika ingin mirip dengan sisi user */}
          <div className='inline-flex flex-col gap-2 p-2 px-4 max-w-2xl bg-white dark:bg-[#57317c]/30 border border-[#80609f]/30 rounded-md'>
            {message.isImage ? (
              <div className='flex flex-col gap-2'>
                <img src={message.content} alt="Generated" className='rounded-md w-full max-w-sm'/>
                <p className='text-xs text-gray-500'>{message.id || "1755178194747"}</p>
              </div>
            ) : (
              <div className='text-sm dark:text-white reset-tw'>{message.content}</div>
            )}
            <span className='text-[10px] text-gray-400'>{message.timestamp}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Message
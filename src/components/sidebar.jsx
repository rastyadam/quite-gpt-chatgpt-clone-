import React, { useState } from 'react'
import { useAppContext } from '../context/appcontext'
import { assets } from '../assets/assets'
import moment from 'moment'
import { useNavigate } from 'react-router-dom'; // 1. Pastikan import ini ada

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
  // 2. Definisikan navigate di sini secara lokal
  const navigate = useNavigate(); 
  
  // 3. Hapus 'navigate' dari baris destructuring useAppContext agar tidak bentrok/error
  const { chats, setSelectedChat, theme, setTheme, user } = useAppContext()
  
  const [search, setSearch] = useState('')

  return (
    <div
      className={`flex flex-col h-screen w-72 p-5
      dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30
      border-r border-[#80609f]/30 backdrop-blur-3xl
      transition-transform duration-300
      max-md:fixed max-md:top-0 max-md:left-0 max-md:z-50
      ${isMenuOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'}`}
    >
      {/* LOGO */}
      <img
        src={theme === 'dark' ? assets.logo_full_dark : assets.logo_full}
        alt="Logo"
        className="w-full max-w-48"
      />

      {/* NEW CHAT */}
      <button
        onClick={() => {
          navigate('/')
          setSelectedChat(null)
          setIsMenuOpen(false)
        }}
        className="flex justify-center items-center w-full py-2 mt-10
        text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6]
        text-sm rounded-md"
      >
        <span className="mr-2 text-xl">+</span>
        New Chat
      </button>

      {/* SEARCH */}
      <div className="flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md">
        <img
          src={assets.search_icon}
          alt="Search"
          className="w-4 not-dark:invert"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search conversations"
          className="text-xs placeholder:text-gray-400 outline-none bg-transparent w-full"
        />
      </div>

      {/* RECENT CHATS */}
      {chats.length > 0 && <p className="mt-4 text-sm">Recent Chats</p>}

      <div className="flex flex-col gap-2 mt-2 overflow-y-auto scrollbar-hide flex-1">
        {chats
          .filter((chat) =>
            chat.messages[0]
              ? chat.messages[0].content
                  .toLowerCase()
                  .includes(search.toLowerCase())
              : chat.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((chat) => (
            <div
              key={chat._id}
              onClick={() => {
                // Sekarang ini akan berjalan karena navigate sudah terdefinisi
                navigate('/')
                setSelectedChat(chat)
                setIsMenuOpen(false)
              }}
              className="p-2 px-4 dark:bg-[#57317C]/10
              border border-gray-300 dark:border-[#80609f]/15
              rounded-md cursor-pointer flex justify-between group"
            >
              <div className="overflow-hidden">
                <p className="truncate">
                  {chat.messages.length > 0
                    ? chat.messages[0].content.slice(0, 32)
                    : chat.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-[#B1A6C0]">
                  {moment(chat.updatedAt).fromNow()}
                </p>
              </div>

              <img
                src={assets.bin_icon}
                className="hidden group-hover:block w-4 not-dark:invert"
                alt=""
              />
            </div>
          ))}
      </div>
      
       {/* COMMUNITY */}

      <div

        onClick={() => {

          navigate('/community')

          setIsMenuOpen(false)

        }}

        className="flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all"

      >

        <img src={assets.gallery_icon} className="w-4.5 not-dark:invert" />

        <p className="text-sm">Community Images</p>

      </div>



      {/* CREDITS */}

      <div

        onClick={() => {

          navigate('/credits')

          setIsMenuOpen(false)

        }}

        className="flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all"

      >

        <img src={assets.diamond_icon} className="w-4.5 dark:invert" />

        <div className="text-sm">

          <p>Credits : {user?.credits}</p>

          <p className="text-xs text-gray-400">

            Purchase credits to use QuickGPT

          </p>

        </div>

      </div>



      {/* DARK MODE */}

      <div className="flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md">

        <div className="flex items-center gap-2 text-sm">

          <img src={assets.theme_icon} className="w-4 not-dark:invert" />

          <p>Dark Mode</p>

        </div>



        <label className="relative inline-flex cursor-pointer">

          <input

            type="checkbox"

            checked={theme === 'dark'}

            onChange={() =>

              setTheme(theme === 'dark' ? 'light' : 'dark')

            }

            className="sr-only peer"

          />

          <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600"></div>

          <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></span>

        </label>

      </div>



      {/* USER */}

      <div className="flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer group">

        <img src={assets.user_icon} className="w-7 rounded-full" />

        <p className="flex-1 text-sm truncate">

          {user ? user.name : 'Login your account'}

        </p>

        {user && (

          <img

            src={assets.logout_icon}

            className="h-5 hidden group-hover:block not-dark:invert"

          />

        )}

      </div>



      {/* CLOSE (MOBILE) */}

      <img

        onClick={() => setIsMenuOpen(false)}

        src={assets.close_icon}

        className="fixed top-4 right-4 w-4 cursor-pointer md:hidden not-dark:invert"

      />

     

    </div>

  )

}



export default Sidebar
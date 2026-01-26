import React, { useState } from 'react';
import Sidebar from './components/sidebar';
import { Route, Routes } from 'react-router-dom';
import Community from './pages/community';
import Credits from './pages/credits';
import ChatBox from './components/chatbox';
import { assets } from './assets/assets';
import { useAppContext } from './context/appcontext';
import './index.css';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { selectedChat } = useAppContext();
  return (
    <>
      {!isMenuOpen && <img src={assets.menu_icon} className="absolute top-3 left-3 w-3 h-8 cursor-pointer md:hidden not-dark:invert" onClick={() => setIsMenuOpen(true)} />}
      <div className="dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white">
        <div className="flex h-screen w-screen">
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          <Routes>
          
<Route path="/" element={<ChatBox key={selectedChat?._id || 'new-chat'} />} />
            <Route path="/community" element={<Community />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

export default App;

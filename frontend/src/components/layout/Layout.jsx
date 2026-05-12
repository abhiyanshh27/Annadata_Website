import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import NeonBlobBackground from '../ui/NeonBlobBackground';
import ChatbotWidget from '../ui/ChatbotWidget';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col relative selection:bg-primary/30">
      <NeonBlobBackground />
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
};

export default Layout;

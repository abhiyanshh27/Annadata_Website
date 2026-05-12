import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import GlowingButton from '../ui/GlowingButton';

const Navbar = () => {
  const location = useLocation();
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Leaf className="text-primary group-hover:neon-glow-primary transition-all" size={24} />
            </div>
            <span className="font-bold text-xl tracking-wider text-white">ANNADATA</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-white hover:text-glow transition-all">Home</Link>
            <Link to="/#about" className="text-gray-300 hover:text-white hover:text-glow transition-all">About</Link>
            <Link to="/#features" className="text-gray-300 hover:text-white hover:text-glow transition-all">Features</Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  to="/profile" 
                  className="text-white font-medium hover:text-primary transition-colors flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm border border-white/20">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                </Link>
                <GlowingButton variant="outlineSecondary" onClick={handleLogout} className="py-1.5 px-4 text-sm">
                  Logout
                </GlowingButton>
              </div>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white font-medium px-4">
                  Log in
                </Link>
                <Link to="/signup">
                  <GlowingButton className="py-2 text-sm">Get Started</GlowingButton>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

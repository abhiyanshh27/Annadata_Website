import React from 'react';
import { Leaf, Mail, MessageSquare, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-surface/50 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="text-primary" size={24} />
              <span className="font-bold text-xl tracking-wider text-white">ANNADATA</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              An AI-powered platform bridging the gap between food surplus and food scarcity. Stop food waste, feed the needy.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary/20 hover:neon-glow-primary transition-all">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary/20 hover:neon-glow-primary transition-all">
                <Mail size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary/20 hover:neon-glow-primary transition-all">
                <Phone size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">How it works</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">For Donors</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">For NGOs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">AI Matching</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} ANNADATA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

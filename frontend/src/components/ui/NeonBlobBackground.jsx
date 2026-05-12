import React from 'react';

const NeonBlobBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-background">
      {/* Top right blob */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] animate-blob"></div>
      
      {/* Bottom left blob */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[150px] animate-blob" style={{ animationDelay: '2s' }}></div>
      
      {/* Center ambient glow */}
      <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full bg-accent2/10 blur-[100px] animate-blob" style={{ animationDelay: '4s' }}></div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
    </div>
  );
};

export default NeonBlobBackground;

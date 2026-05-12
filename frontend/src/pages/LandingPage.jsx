import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Activity, Globe, ArrowRight } from 'lucide-react';
import GlowingButton from '../components/ui/GlowingButton';
import GlassCard from '../components/ui/GlassCard';

const LandingPage = () => {
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const getDashboardLink = () => {
    if (user) {
      return user.role === 'ngo' ? '/ngo-dashboard' : '/donor-dashboard';
    }
    return '/signup';
  };

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center text-center mt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase">
            AI-Powered Food Rescue
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight tracking-tight">
            Stop Food Waste, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent1 text-glow">
              Feed The Needy.
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Connect your surplus food with nearby NGOs instantly using our smart AI matching system. Be the hero your city needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {user ? (
              <Link to={getDashboardLink()}>
                <GlowingButton className="text-lg px-8 py-4 flex items-center gap-2">
                  Go to Dashboard <ArrowRight size={20} className="fill-white" />
                </GlowingButton>
              </Link>
            ) : (
              <>
                <Link to="/signup">
                  <GlowingButton className="text-lg px-8 py-4 flex items-center gap-2">
                    Donate Food <Heart size={20} className="fill-white" />
                  </GlowingButton>
                </Link>
                <Link to="/signup">
                  <GlowingButton variant="outlineSecondary" className="text-lg px-8 py-4">
                    Join as NGO
                  </GlowingButton>
                </Link>
              </>
            )}
          </div>
        </motion.div>
      </section>

      {/* Problem Section (The Crisis) */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
        <div className="relative z-10 px-4 md:px-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="uppercase tracking-[6px] text-orange-400 mb-4">
              The Crisis
            </p>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight text-white">
              A World of Abundance <br />
              Yet Millions Starve
            </h2>
            <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Every year, billions of tons of food are wasted while millions
              sleep hungry. The problem is not food production —
              it’s food distribution.
            </p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 md:mt-20">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 hover:scale-105 transition duration-300"
            >
              <h1 className="text-5xl md:text-6xl font-extrabold text-orange-400">
                1.3B
              </h1>
              <p className="mt-4 text-gray-400 text-lg">
                Tonnes of food wasted yearly
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 hover:scale-105 transition duration-300"
            >
              <h1 className="text-5xl md:text-6xl font-extrabold text-purple-400">
                828M
              </h1>
              <p className="mt-4 text-gray-400 text-lg">
                People suffer from hunger
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 hover:scale-105 transition duration-300"
            >
              <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-400">
                67%
              </h1>
              <p className="mt-4 text-gray-400 text-lg">
                People want to help but don't know how
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="relative z-10 px-4 md:px-10">
          <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-center">
            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <p className="uppercase tracking-[6px] text-green-400 mb-4">
                The Solution
              </p>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight text-white">
                ANNADATA Bridges <br />
                The Gap
              </h2>
              <p className="mt-8 text-gray-400 text-lg md:text-xl leading-relaxed">
                ANNADATA connects food donors, NGOs, and needy people
                through an AI-powered smart matching system that reduces
                food waste and feeds people faster.
              </p>

              <div className="mt-10 flex flex-col gap-5">
                {[
                  { text: 'Real-time food donation listing', color: 'bg-orange-400', shadow: 'shadow-[0_0_10px_rgba(249,115,22,0.6)]' },
                  { text: 'AI-powered nearby NGO matching', color: 'bg-cyan-400', shadow: 'shadow-[0_0_10px_rgba(34,211,238,0.6)]' },
                  { text: 'Live tracking and smart routing', color: 'bg-purple-400', shadow: 'shadow-[0_0_10px_rgba(192,132,252,0.6)]' },
                  { text: 'Transparent impact analytics', color: 'bg-green-400', shadow: 'shadow-[0_0_10px_rgba(74,222,128,0.6)]' },
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                    className="flex items-center gap-4"
                  >
                    <div className={`w-4 h-4 ${item.color} rounded-full ${item.shadow}`}></div>
                    <p className="text-lg text-gray-300">
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex justify-center mt-10 md:mt-0"
            >
              <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
                {/* Center Circle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    animate={{ boxShadow: ['0 0 20px rgba(74,222,128,0.2)', '0 0 60px rgba(74,222,128,0.4)', '0 0 20px rgba(74,222,128,0.2)'] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-green-400/20 border border-green-400 flex items-center justify-center backdrop-blur-xl z-10"
                  >
                    <h1 className="text-xl md:text-3xl font-extrabold text-green-400">
                      ANNADATA
                    </h1>
                  </motion.div>
                </div>

                {/* Top */}
                <motion.div 
                  initial={{ y: -50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
                >
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-cyan-400/10 border border-cyan-400 flex items-center justify-center backdrop-blur-xl hover:scale-110 transition shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                    <p className="text-cyan-400 font-bold text-sm md:text-base">
                      Donor
                    </p>
                  </div>
                </motion.div>

                {/* Bottom Left */}
                <motion.div 
                  initial={{ x: -50, y: 50, opacity: 0 }}
                  whileInView={{ x: 0, y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute bottom-0 left-0 md:left-4 z-20"
                >
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-orange-400/10 border border-orange-400 flex items-center justify-center backdrop-blur-xl hover:scale-110 transition shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                    <p className="text-orange-400 font-bold text-sm md:text-base">
                      NGO
                    </p>
                  </div>
                </motion.div>

                {/* Bottom Right */}
                <motion.div 
                  initial={{ x: 50, y: 50, opacity: 0 }}
                  whileInView={{ x: 0, y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="absolute bottom-0 right-0 md:right-4 z-20"
                >
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-purple-400/10 border border-purple-400 flex items-center justify-center backdrop-blur-xl hover:scale-110 transition shadow-[0_0_20px_rgba(192,132,252,0.2)]">
                    <p className="text-purple-400 font-bold text-sm md:text-base">
                      Receiver
                    </p>
                  </div>
                </motion.div>
                
                {/* Connecting lines for visualization (SVG) */}
                <motion.svg 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.3 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className="absolute inset-0 w-full h-full -z-10 pointer-events-none"
                >
                  <motion.line initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.2 }} x1="50%" y1="20%" x2="50%" y2="50%" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4" />
                  <motion.line initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.2 }} x1="20%" y1="80%" x2="50%" y2="50%" stroke="#f97316" strokeWidth="2" strokeDasharray="4" />
                  <motion.line initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1, delay: 1.2 }} x1="80%" y1="80%" x2="50%" y2="50%" stroke="#c084fc" strokeWidth="2" strokeDasharray="4" />
                </motion.svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Smart Solutions for a <span className="text-secondary">Better Future</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Our platform leverages modern technology to ensure seamless food distribution from donors to the people who need it most.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <GlassCard className="text-center flex flex-col items-center p-8 hover:border-primary/50 transition-colors h-full">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-6 neon-glow-primary">
                <Activity size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Matching</h3>
              <p className="text-gray-400">Our smart algorithm matches your donation with the most suitable and nearest NGO automatically.</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <GlassCard className="text-center flex flex-col items-center p-8 hover:border-secondary/50 transition-colors h-full">
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary mb-6 neon-glow-secondary">
                <Globe size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Live Directions</h3>
              <p className="text-gray-400">One-click Google Maps integration ensures quick and efficient food pickup and delivery routing.</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <GlassCard className="text-center flex flex-col items-center p-8 hover:border-accent1/50 transition-colors h-full">
              <div className="w-16 h-16 rounded-2xl bg-accent1/20 flex items-center justify-center text-accent1 mb-6" style={{ boxShadow: '0 0 15px rgba(34, 197, 94, 0.5)' }}>
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Impact Tracking</h3>
              <p className="text-gray-400">Track your donations and see the real-world impact you're making in your community.</p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-5xl mx-auto px-4 py-20 mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard dark className="text-center p-12 relative overflow-hidden border-primary/30">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/10 to-transparent pointer-events-none"></div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">Ready to make a difference?</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">Join hundreds of restaurants, caterers, and individuals who are already saving food and feeding lives.</p>
            <Link to={getDashboardLink()} className="inline-block relative z-10">
              <GlowingButton variant="primary" className="flex items-center gap-2">
                {user ? 'Go to Dashboard' : 'Start Donating Now'} <ArrowRight size={20} />
              </GlowingButton>
            </Link>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  );
};

export default LandingPage;

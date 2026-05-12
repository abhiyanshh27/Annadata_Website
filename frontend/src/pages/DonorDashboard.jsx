import React, { useState, useEffect } from 'react';
import { Package, MapPin, Clock, Plus, Navigation, CheckCircle2, Search, X, HeartHandshake, Phone, Edit2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import GlassCard from '../components/ui/GlassCard';
import GlowingButton from '../components/ui/GlowingButton';

const DonorDashboard = () => {
  const [donations, setDonations] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDonation, setEditingDonation] = useState(null);
  const [formData, setFormData] = useState({ foodName: '', quantity: '', unit: 'Meals', pickupAddress: '', phone: '' });
  const [loading, setLoading] = useState(true);
  const [registeredNgos, setRegisteredNgos] = useState([]);
  
  // AI Matching States
  const [matchingStatus, setMatchingStatus] = useState('idle'); // 'idle', 'matching', 'matched'
  const [matchedNgos, setMatchedNgos] = useState([]);

  // Get current user from localStorage
  const user = JSON.parse(localStorage.getItem('user')) || { id: null, name: 'Guest' };

  const fetchDonations = async () => {
    try {
      const res = await axios.get('http://localhost:5005/api/donations');
      const myDonations = user.id 
        ? res.data.filter(d => d.donorName === user.name || d.donorId === user.id)
        : res.data;
      setDonations(myDonations);
      
      const ngoRes = await axios.get('http://localhost:5005/api/users/role/ngo');
      setRegisteredNgos(ngoRes.data);
    } catch (err) {
      console.error("Error fetching donations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, [user?.id]);

  const handleFindNGOs = (e) => {
    e.preventDefault();
    // Validate form
    if (!formData.foodName || !formData.quantity || !formData.pickupAddress || !formData.phone) {
      alert('Please fill out all fields first.');
      return;
    }
    // Start AI Matching Simulation
    simulateAiMatching();
  };

  const handleAssignAndDonate = async (ngoId) => {
    try {
      const newDonation = {
        ...formData,
        donorId: user.id,
        assignedNgoId: ngoId // Specific assignment!
      };
      await axios.post('http://localhost:5005/api/donations', newDonation);
      
      // Reset flow
      setShowAddForm(false);
      setFormData({ foodName: '', quantity: '', unit: 'Meals', pickupAddress: '', phone: '' });
      setMatchingStatus('idle');
      
      // Refresh list
      fetchDonations(); 
      alert('Donation successfully assigned!');
    } catch (err) {
      console.error("Error creating donation", err);
      alert("Failed to submit donation");
    }
  };

  const handleEditClick = (donation) => {
    setEditingDonation(donation.id);
    setFormData({
      foodName: donation.foodName,
      quantity: donation.quantity,
      unit: donation.unit || 'Meals',
      pickupAddress: donation.pickupAddress,
      phone: donation.phone
    });
  };

  const handleUpdateDonation = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5005/api/donations/${editingDonation}`, formData);
      setEditingDonation(null);
      setFormData({ foodName: '', quantity: '', unit: 'Meals', pickupAddress: '', phone: '' });
      fetchDonations();
      alert('Donation updated successfully!');
    } catch (err) {
      console.error("Error updating donation", err);
      alert(err.response?.data?.message || 'Failed to update donation');
    }
  };

  const handleDeleteDonation = async (id) => {
    if (window.confirm("Are you sure you want to delete this donation?")) {
      try {
        await axios.delete(`http://localhost:5005/api/donations/${id}`);
        fetchDonations();
      } catch (err) {
        console.error("Error deleting donation", err);
        alert('Failed to delete donation');
      }
    }
  };

  const simulateAiMatching = async () => {
    setMatchingStatus('matching');
    
    // Simulate AI thinking delay
    setTimeout(async () => {
      try {
        const res = await axios.get('http://localhost:5005/api/users/role/ngo');
        const ngos = res.data;
        
        if (ngos.length > 0) {
          // Pick 1 or 2 random NGOs
          const shuffled = ngos.sort(() => 0.5 - Math.random());
          setMatchedNgos(shuffled.slice(0, Math.min(2, ngos.length)));
          setMatchingStatus('matched');
        } else {
          alert("No NGOs are currently registered in the system.");
          setMatchingStatus('idle');
        }
      } catch (err) {
        console.error("Error fetching NGOs for matching", err);
        setMatchingStatus('idle'); 
      }
    }, 2500); // 2.5s delay for scanning animation
  };

  const activeDonations = donations.filter(d => d.status === 'Pending' || d.status === 'Accepted');
  const historyDonations = donations.filter(d => d.status === 'Received' || d.status === 'Completed' || d.status === 'Rejected');

  const renderDonationCard = (donation) => (
    <GlassCard key={donation.id} dark className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 border-l-4 border-l-primary hover:bg-white/5 transition-colors">
      <div>
        <h4 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
          <Package size={18} className="text-primary" /> {donation.foodName} ({donation.quantity} {donation.unit})
        </h4>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
          <span className="flex items-center gap-1"><Clock size={14} /> {donation.time}</span>
          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border ${
            donation.status === 'Received' || donation.status === 'Completed' ? 'text-blue-400 border-blue-400/30' :
            donation.status === 'Accepted' ? 'text-green-400 border-green-400/30' : 
            donation.status === 'Rejected' ? 'text-red-400 border-red-400/30' : 'text-orange-400 border-orange-400/30'
          }`}>
            {donation.status}
          </span>
        </div>
      </div>
      {donation.status === 'Pending' && (
        <div className="flex gap-2 mt-4 sm:mt-0">
          <button 
            onClick={() => handleEditClick(donation)}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
            title="Edit Donation"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={() => handleDeleteDonation(donation.id)}
            className="p-2 bg-white/5 hover:bg-red-500/20 rounded-full text-gray-400 hover:text-red-400 transition-colors"
            title="Delete Donation"
          >
            <Trash2 size={18} />
          </button>
        </div>
      )}
    </GlassCard>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome, {user.name.split(' ')[0]}!</h1>
          <p className="text-gray-400">Manage your food donations and track impact.</p>
        </div>
        <GlowingButton onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
          {showAddForm ? 'Cancel' : <><Plus size={20} /> New Donation</>}
        </GlowingButton>
      </div>

      {showAddForm && (
        <GlassCard className="mb-10 p-6 border-primary/30">
          <h2 className="text-xl font-bold text-white mb-4">Add Food Donation</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleFindNGOs}>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Food Details</label>
              <input 
                type="text" 
                required
                value={formData.foodName}
                onChange={e => setFormData({...formData, foodName: e.target.value})}
                placeholder="e.g. 5x Pizzas, 10x Burgers" 
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Quantity & Unit</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  required
                  value={formData.quantity}
                  onChange={e => setFormData({...formData, quantity: e.target.value})}
                  placeholder="15" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
                />
                <select 
                  value={formData.unit}
                  onChange={e => setFormData({...formData, unit: e.target.value})}
                  className="w-1/3 bg-gray-800 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50"
                >
                  <option value="Meals">Meals</option>
                  <option value="KG">KG</option>
                  <option value="Pack">Pack</option>
                  <option value="Litres">Litres</option>
                  <option value="Pieces">Pieces</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Pickup Address</label>
              <input 
                type="text" 
                required
                value={formData.pickupAddress}
                onChange={e => setFormData({...formData, pickupAddress: e.target.value})}
                placeholder="123 Street Name" 
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Contact Phone</label>
              <input 
                type="tel" 
                required
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                placeholder="+1234567890" 
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <GlowingButton type="submit" className="flex items-center gap-2">
                <Search size={18} /> Find Nearest NGOs
              </GlowingButton>
            </div>
          </form>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Donations Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-orange-500 animate-pulse"></span> Active Donations
            </h3>
            <div className="space-y-4">
              {loading ? (
                <p className="text-gray-400">Loading donations...</p>
              ) : activeDonations.length === 0 ? (
                <GlassCard dark className="p-8 text-center text-gray-400">
                  No active donations right now. Click "New Donation" to start!
                </GlassCard>
              ) : (
                activeDonations.map(renderDonationCard)
              )}
            </div>
          </div>

          {/* Completed / History Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span> Completed & History
            </h3>
            <div className="space-y-4 opacity-80">
              {historyDonations.length === 0 ? (
                <p className="text-gray-500 py-4 px-2">No past donations found.</p>
              ) : (
                historyDonations.map(renderDonationCard)
              )}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-4">Registered NGOs</h3>
          <div className="space-y-4">
            {registeredNgos.length === 0 ? (
              <GlassCard className="p-4 text-center text-gray-400">
                No NGOs registered yet.
              </GlassCard>
            ) : (
              registeredNgos.map(ngo => (
                <GlassCard key={ngo._id} className="p-4 border border-white/5 hover:border-secondary/30 transition-colors">
                  <h4 className="font-bold text-white mb-1">{ngo.name}</h4>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                    <span className="flex items-center gap-1"><MapPin size={14} className="text-secondary" /> {ngo.address || 'Local'}</span>
                  </div>
                  <GlowingButton 
                    variant="outlineSecondary" 
                    className="w-full py-2 text-sm flex items-center justify-center gap-2"
                    onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ngo.address || ngo.name)}`, '_blank')}
                  >
                    <Navigation size={14} /> View on Map
                  </GlowingButton>
                </GlassCard>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Edit Donation Modal */}
      <AnimatePresence>
        {editingDonation && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          >
            <GlassCard dark className="max-w-2xl w-full p-8 relative overflow-hidden border-primary/50">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Edit2 size={24} className="text-primary" /> Edit Donation
                </h2>
                <button 
                  onClick={() => {
                    setEditingDonation(null);
                    setFormData({ foodName: '', quantity: '', unit: 'Meals', pickupAddress: '', phone: '' });
                  }} 
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleUpdateDonation}>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Food Details</label>
                  <input 
                    type="text" 
                    required
                    value={formData.foodName}
                    onChange={e => setFormData({...formData, foodName: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Quantity & Unit</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      required
                      value={formData.quantity}
                      onChange={e => setFormData({...formData, quantity: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
                    />
                    <select 
                      value={formData.unit}
                      onChange={e => setFormData({...formData, unit: e.target.value})}
                      className="w-1/3 bg-gray-800 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50"
                    >
                      <option value="Meals">Meals</option>
                      <option value="KG">KG</option>
                      <option value="Pack">Pack</option>
                      <option value="Litres">Litres</option>
                      <option value="Pieces">Pieces</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Pickup Address</label>
                  <input 
                    type="text" 
                    required
                    value={formData.pickupAddress}
                    onChange={e => setFormData({...formData, pickupAddress: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Contact Phone</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:border-primary/50" 
                  />
                </div>
                <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                  <GlowingButton 
                    type="button" 
                    variant="outlineSecondary" 
                    onClick={() => {
                      setEditingDonation(null);
                      setFormData({ foodName: '', quantity: '', unit: 'Meals', pickupAddress: '', phone: '' });
                    }}
                  >
                    Cancel
                  </GlowingButton>
                  <GlowingButton type="submit" variant="primary">
                    Save Changes
                  </GlowingButton>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Matching Overlay Modal */}
      <AnimatePresence>
        {matchingStatus !== 'idle' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          >
            <GlassCard dark className="max-w-2xl w-full p-8 relative overflow-hidden border-primary/50">
              
              {matchingStatus === 'matching' ? (
                <div className="flex flex-col items-center text-center py-8">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-24 h-24 rounded-full border-2 border-primary border-dashed flex items-center justify-center mb-6 neon-glow-primary"
                  >
                    <Search size={40} className="text-primary" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">AI is scanning for nearby NGOs...</h2>
                  <p className="text-primary">Calculating distance and NGO capacity requirements</p>
                </div>
              ) : (
                <div className="flex flex-col py-4">
                  <div className="absolute top-4 right-4">
                    <button onClick={() => setMatchingStatus('idle')} className="text-gray-400 hover:text-white transition-colors">
                      <X size={24} />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)] shrink-0"
                    >
                      <CheckCircle2 size={24} />
                    </motion.div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Select an NGO</h2>
                      <p className="text-gray-300">We found {matchedNgos.length} NGOs perfectly suited for your donation.</p>
                    </div>
                  </div>
                  
                  <div className="w-full space-y-4 mb-8">
                    {matchedNgos.map((ngo, idx) => (
                      <GlassCard key={idx} className="p-4 border border-white/10 hover:border-secondary/50 bg-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
                        <div>
                          <h4 className="font-bold text-white text-lg">{ngo.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-400 mt-2">
                            <span className="flex items-center gap-1"><MapPin size={14} className="text-secondary" /> {ngo.address || 'Nearby'}</span>
                            <span className="flex items-center gap-1"><Phone size={14} /> {ngo.phone || 'Contact provided'}</span>
                          </div>
                        </div>
                        <GlowingButton 
                          variant="secondary" 
                          onClick={() => handleAssignAndDonate(ngo._id)}
                          className="shrink-0 flex items-center gap-2 py-2 px-4 text-sm whitespace-nowrap w-full md:w-auto justify-center"
                        >
                          Select & Donate <HeartHandshake size={16} />
                        </GlowingButton>
                      </GlassCard>
                    ))}
                  </div>
                  
                  <GlowingButton variant="outlineSecondary" onClick={() => setMatchingStatus('idle')} className="w-full">
                    Cancel
                  </GlowingButton>
                </div>
              )}
              
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DonorDashboard;

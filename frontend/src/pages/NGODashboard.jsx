import React, { useState, useEffect } from 'react';
import { Package, MapPin, Phone, CheckCircle, Navigation } from 'lucide-react';
import axios from 'axios';
import GlassCard from '../components/ui/GlassCard';
import GlowingButton from '../components/ui/GlowingButton';

const NGODashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem('user')) || { id: null, name: 'NGO' };

  const fetchRequests = async () => {
    try {
      const res = await axios.get('http://localhost:5005/api/donations');
      // NGOs see pending requests that are either globally unassigned OR specifically assigned to them
      const availableRequests = res.data.filter(d => 
        (d.status === 'Pending' && !d.assignedNgoId) || d.assignedNgoId === user.id
      );
      setRequests(availableRequests);
    } catch (err) {
      console.error("Error fetching requests", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
    // Poll for new requests every 30 seconds
    const interval = setInterval(fetchRequests, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.patch(`http://localhost:5005/api/donations/${id}/accept`, {
        ngoId: user.id
      });
      fetchRequests(); // Refresh list to show 'Accepted'
      alert('Donation Accepted Successfully!');
    } catch (err) {
      console.error("Error accepting donation", err);
      alert('Failed to accept donation');
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.patch(`http://localhost:5005/api/donations/${id}/reject`, {
        ngoId: user.id
      });
      fetchRequests(); // Refresh list to hide rejected donation
      // No alert needed to keep it silent and fast, but can add if preferred
    } catch (err) {
      console.error("Error rejecting donation", err);
      alert('Failed to reject donation');
    }
  };

  const handleReceive = async (id) => {
    try {
      await axios.patch(`http://localhost:5005/api/donations/${id}/receive`);
      fetchRequests(); // Refresh list to show 'Received'
      alert('Donation marked as Received!');
    } catch (err) {
      console.error("Error receiving donation", err);
      alert('Failed to mark as received');
    }
  };

  // Filter out any requests this NGO has explicitly rejected
  const visibleRequests = requests.filter(r => !(r.rejectedBy || []).includes(user.id));

  const pendingCount = visibleRequests.filter(r => r.status === 'Pending').length;

  const activeRequests = visibleRequests.filter(r => r.status === 'Pending' || r.status === 'Accepted');
  const receivedRequests = visibleRequests.filter(r => r.status === 'Received' || r.status === 'Completed');

  // Dynamically calculate stats
  const peopleFed = receivedRequests.reduce((total, req) => total + (req.quantity || 0), 0);
  const totalImpact = receivedRequests.length;

  const renderRequestCard = (req) => (
    <GlassCard key={req.id} dark className={`p-6 border transition-all ${
      req.status === 'Accepted' ? 'border-green-500/50 bg-green-900/10' : 
      (req.status === 'Received' || req.status === 'Completed') ? 'border-blue-500/30 bg-blue-900/10' : 'border-white/5 hover:border-white/20'
    }`}>
      <div className="flex flex-col md:flex-row justify-between gap-6">
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">{req.donorName}</h3>
            <div className="flex gap-2 items-center">
              <span className={`text-xs px-2 py-1 rounded-full border ${
                (req.status === 'Received' || req.status === 'Completed') ? 'text-blue-400 border-blue-400/30 bg-blue-400/10' :
                req.status === 'Accepted' ? 'text-green-400 border-green-400/30' : 'text-orange-400 border-orange-400/30 bg-orange-400/10'
              }`}>
                {req.status}
              </span>
              <span className="text-xs text-gray-400 bg-white/10 px-2 py-1 rounded-full">{req.time}</span>
            </div>
          </div>
          
          <div className="text-primary font-medium flex items-center gap-2">
            <Package size={18} /> {req.foodName} ({req.quantity} {req.unit || 'Meals'})
          </div>
          
          <div className="text-gray-400 flex items-center gap-2 text-sm">
            <MapPin size={16} /> {req.pickupAddress} <span className="text-secondary ml-2">({req.distance || '1.2 km'})</span>
          </div>
          
          <div className="text-gray-400 flex items-center gap-2 text-sm">
            <Phone size={16} /> {req.phone}
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row md:flex-col justify-center gap-3 min-w-[150px]">
          {req.status === 'Pending' ? (
            <div className="flex gap-2 w-full justify-center">
              <GlowingButton 
                variant="primary" 
                className="py-2 text-sm flex items-center justify-center gap-2 flex-1"
                onClick={() => handleAccept(req.id)}
              >
                <CheckCircle size={16} /> Accept
              </GlowingButton>
              <button 
                className="py-2 px-3 text-sm flex items-center justify-center gap-1 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                onClick={() => handleReject(req.id)}
              >
                <span className="sr-only">Reject</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
          ) : req.status === 'Accepted' ? (
            <GlowingButton 
              variant="secondary" 
              className="py-2 text-sm flex items-center justify-center gap-2"
              onClick={() => handleReceive(req.id)}
            >
              <Package size={16} /> Received
            </GlowingButton>
          ) : (
            <div className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2">
              <CheckCircle size={16} /> Completed
            </div>
          )}
          
          {(req.status !== 'Received' && req.status !== 'Completed') && (
            <GlowingButton 
              variant="outlineSecondary" 
              className="py-2 text-sm flex items-center justify-center gap-2"
              onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(req.pickupAddress)}`, '_blank')}
            >
              <Navigation size={16} /> Directions
            </GlowingButton>
          )}
        </div>
      </div>
    </GlassCard>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome, {user.name}!</h1>
        <p className="text-gray-400">Review nearby food donations and arrange pickups.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <GlassCard className="p-6 border-t-4 border-t-primary">
          <h3 className="text-gray-400 font-medium mb-1">Available Pending Donations</h3>
          <p className="text-3xl font-bold text-white">{pendingCount}</p>
        </GlassCard>
        <GlassCard className="p-6 border-t-4 border-t-secondary">
          <h3 className="text-gray-400 font-medium mb-1">Total Meals Collected</h3>
          <p className="text-3xl font-bold text-white">{peopleFed}</p>
        </GlassCard>
        <GlassCard className="p-6 border-t-4 border-t-accent1">
          <h3 className="text-gray-400 font-medium mb-1">Total Completed Pickups</h3>
          <p className="text-3xl font-bold text-white">{totalImpact}</p>
        </GlassCard>
      </div>

      {loading ? (
        <p className="text-gray-400 text-center py-10">Scanning for nearby donations...</p>
      ) : (
        <>
          {/* Active Category */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-orange-500 animate-pulse"></span> Active Requests
            </h2>
            <div className="space-y-6">
              {activeRequests.length === 0 ? (
                <GlassCard dark className="p-8 text-center text-gray-400 border border-white/5">
                  No active or pending food donations right now.
                </GlassCard>
              ) : (
                activeRequests.map(renderRequestCard)
              )}
            </div>
          </div>

          {/* Received Category */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span> Received & Completed
            </h2>
            <div className="space-y-6 opacity-80">
              {receivedRequests.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No completed donations yet.</p>
              ) : (
                receivedRequests.map(renderRequestCard)
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NGODashboard;

import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Building, ArrowLeft, Save, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/ui/GlassCard';
import GlowingButton from '../components/ui/GlowingButton';

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', phone: '', address: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user || !user.id) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:5005/api/users/${user.id}`);
        setProfileData(res.data);
        setEditForm({
          name: res.data.name || '',
          phone: res.data.phone || '',
          address: res.data.address || ''
        });
      } catch (err) {
        console.error("Error fetching profile", err);
        setError('Failed to load profile details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id, navigate]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await axios.put(`http://localhost:5005/api/users/${user.id}`, editForm);
      setProfileData(res.data);
      
      // Update local storage name so Navbar reflects changes
      const updatedUser = { ...user, name: res.data.name };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile", err);
      alert('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditForm({
      name: profileData.name || '',
      phone: profileData.phone || '',
      address: profileData.address || ''
    });
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="text-white text-xl animate-pulse">Loading Profile...</div>
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <GlassCard className="p-8 text-center border-red-500/30">
          <p className="text-red-400 mb-4">{error || 'Profile not found'}</p>
          <GlowingButton onClick={() => navigate('/')}>Return Home</GlowingButton>
        </GlassCard>
      </div>
    );
  }

  const isNgo = profileData.role === 'ngo';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link 
        to={isNgo ? '/ngo-dashboard' : '/donor-dashboard'} 
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </Link>

      <GlassCard className={`p-8 md:p-12 border-t-4 ${isNgo ? 'border-t-secondary' : 'border-t-primary'}`}>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-10">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold bg-white/5 border-2 shrink-0 ${
            isNgo ? 'border-secondary text-secondary neon-glow-secondary' : 'border-primary text-primary neon-glow-primary'
          }`}>
            {profileData.name.charAt(0).toUpperCase()}
          </div>
          
          <div className="flex-1 w-full">
            {isEditing ? (
              <input 
                type="text" 
                value={editForm.name}
                onChange={e => setEditForm({...editForm, name: e.target.value})}
                className="w-full text-2xl font-bold bg-white/5 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary mb-2"
                placeholder="Full Name / Organization Name"
              />
            ) : (
              <h1 className="text-3xl font-bold text-white mb-2">{profileData.name}</h1>
            )}
            
            <div className="flex items-center gap-3 mt-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                isNgo ? 'bg-secondary/20 text-secondary border border-secondary/30' : 'bg-primary/20 text-primary border border-primary/30'
              }`}>
                {profileData.role} Account
              </span>
              <span className="text-gray-400 text-sm">Joined {new Date(profileData.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">Contact Info</h3>
            
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-white/5 rounded-lg text-gray-400">
                <Mail size={20} />
              </div>
              <div className="w-full">
                <p className="text-sm text-gray-400 font-medium mb-1">Email Address (Cannot be changed)</p>
                <p className="text-white text-lg bg-black/20 px-3 py-1.5 rounded-md inline-block w-full">{profileData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-white/5 rounded-lg text-gray-400">
                <Phone size={20} />
              </div>
              <div className="w-full">
                <p className="text-sm text-gray-400 font-medium mb-1">Phone Number</p>
                {isEditing ? (
                  <input 
                    type="tel" 
                    value={editForm.phone}
                    onChange={e => setEditForm({...editForm, phone: e.target.value})}
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-primary"
                    placeholder="Enter phone number"
                  />
                ) : (
                  <p className="text-white text-lg">{profileData.phone || 'Not provided'}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">Location</h3>
            
            <div className="flex items-start gap-4">
              <div className="mt-1 p-2 bg-white/5 rounded-lg text-gray-400">
                {isNgo ? <Building size={20} /> : <MapPin size={20} />}
              </div>
              <div className="w-full">
                <p className="text-sm text-gray-400 font-medium mb-1">{isNgo ? 'Headquarters' : 'Primary Address'}</p>
                {isEditing ? (
                  <textarea 
                    value={editForm.address}
                    onChange={e => setEditForm({...editForm, address: e.target.value})}
                    rows="3"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary resize-none"
                    placeholder="Enter full address"
                  />
                ) : (
                  <p className="text-white text-lg">{profileData.address || 'Not provided'}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-end gap-4 border-t border-white/5 pt-6">
          {isEditing ? (
            <>
              <GlowingButton variant="outlineSecondary" onClick={handleCancel} disabled={saving} className="flex items-center gap-2">
                <X size={18} /> Cancel
              </GlowingButton>
              <GlowingButton variant="primary" onClick={handleSave} disabled={saving} className="flex items-center gap-2">
                <Save size={18} /> {saving ? 'Saving...' : 'Save Changes'}
              </GlowingButton>
            </>
          ) : (
            <GlowingButton variant="outlineSecondary" onClick={() => setIsEditing(true)}>
              Edit Profile
            </GlowingButton>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

export default Profile;

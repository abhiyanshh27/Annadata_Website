const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 🚀 Bypass ISP DNS Blocking by forcing Google DNS 
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Import Mongoose Models
const User = require('./models/User');
const Donation = require('./models/Donation');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('ANNADATA API is running with MongoDB...');
});

app.get('/health', (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ status: 'unavailable' });
  }
  res.json({ status: 'ok' });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/annadata", {
  family: 4 // Force IPv4
})
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("MongoDB Connection Error: ", err));

// ==========================================
// Authentication Routes
// ==========================================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, address, role } = req.body;

    // Check if user already exists for this specific role
    let user = await User.findOne({ email, role });
    if (user) return res.status(400).json({ message: `You already have an account registered as a ${role.toUpperCase()}.` });

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User
    user = new User({ name, email, password: hashedPassword, phone, address, role });
    await user.save();

    // Generate JWT Token
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET || 'annadata_secret', { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name, email, role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Find User with specific role
    const user = await User.findOne({ email, role });
    if (!user) return res.status(400).json({ message: `No ${role.toUpperCase()} account found with this email. Please sign up or select the correct role.` });

    // Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // Generate JWT Token
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET || 'annadata_secret', { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/users/role/ngo', async (req, res) => {
  try {
    const ngos = await User.find({ role: 'ngo' }).select('-password');
    res.json(ngos);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, phone, address },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ==========================================
// Donation Routes
// ==========================================
app.get('/api/donations', async (req, res) => {
  try {
    // Fetch all donations and populate donor details
    const donations = await Donation.find().populate('donorId', 'name email phone').sort({ createdAt: -1 });

    // Format output for frontend
    const formattedDonations = donations.map(d => ({
      id: d._id,
      foodName: d.foodName,
      quantity: d.quantity,
      unit: d.unit || 'Meals',
      pickupAddress: d.pickupAddress,
      phone: d.phone,
      status: d.status,
      assignedNgoId: d.assignedNgoId, // Ensure NGO can see their accepted orders
      rejectedBy: d.rejectedBy || [], // Ensure NGOs don't see rejected orders
      donorName: d.donorId ? d.donorId.name : 'Unknown Donor',
      time: new Date(d.createdAt).toLocaleTimeString(),
      distance: 'TBD'
    }));

    res.json(formattedDonations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/donations', async (req, res) => {
  try {
    const { foodName, quantity, unit, pickupAddress, phone, donorId, assignedNgoId } = req.body;

    const newDonation = new Donation({
      foodName,
      quantity,
      unit: unit || 'Meals',
      pickupAddress,
      phone,
      donorId, // Will require passing a valid User ID from frontend
      assignedNgoId: assignedNgoId || null,
      status: 'Pending'
    });

    await newDonation.save();

    res.status(201).json(newDonation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.patch('/api/donations/:id/accept', async (req, res) => {
  try {
    const { id } = req.params;
    const { ngoId } = req.body; // The NGO accepting the food

    const donation = await Donation.findByIdAndUpdate(
      id,
      { status: 'Accepted', assignedNgoId: ngoId },
      { new: true }
    );

    if (!donation) return res.status(404).json({ message: 'Donation not found' });

    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.patch('/api/donations/:id/reject', async (req, res) => {
  try {
    const { id } = req.params;
    const { ngoId } = req.body; // The NGO rejecting the food

    const donation = await Donation.findById(id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });

    // Add NGO to rejectedBy array
    if (!donation.rejectedBy.includes(ngoId)) {
      donation.rejectedBy.push(ngoId);
    }

    // Set the overall status to Rejected so the donor knows
    donation.status = 'Rejected';
    donation.assignedNgoId = null;

    await donation.save();
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.put('/api/donations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { foodName, quantity, unit, pickupAddress, phone } = req.body;

    const donation = await Donation.findById(id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });

    // Only allow editing if status is Pending
    if (donation.status !== 'Pending') {
      return res.status(400).json({ message: 'Cannot edit an order that is already Accepted, Received, or Rejected.' });
    }

    donation.foodName = foodName || donation.foodName;
    donation.quantity = quantity || donation.quantity;
    donation.unit = unit || donation.unit;
    donation.pickupAddress = pickupAddress || donation.pickupAddress;
    donation.phone = phone || donation.phone;

    await donation.save();
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.delete('/api/donations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const donation = await Donation.findByIdAndDelete(id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    res.json({ message: 'Donation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.patch('/api/donations/:id/receive', async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await Donation.findByIdAndUpdate(
      id,
      { status: 'Received' },
      { new: true }
    );

    if (!donation) return res.status(404).json({ message: 'Donation not found' });

    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

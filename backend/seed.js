const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Donation = require('./models/Donation');

dotenv.config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Bypass DNS block

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/annadata", { family: 4 })
  .then(async () => {
    console.log("Connected to MongoDB for Seeding...");
    
    // Find a donor and an NGO
    const donor = await User.findOne({ role: 'donor' });
    const ngo = await User.findOne({ role: 'ngo' });
    
    if (!donor || !ngo) {
      console.log("Please create at least one Donor and one NGO account before seeding.");
      process.exit(1);
    }

    const mockDonations = [
      {
        foodName: "Fresh Veggie Sandwiches",
        quantity: 50,
        pickupAddress: "Central Park West",
        phone: "+91 9876543210",
        donorId: donor._id,
        assignedNgoId: ngo._id,
        status: "Accepted"
      },
      {
        foodName: "Mixed Fruit Bowls",
        quantity: 120,
        pickupAddress: "City Mall Food Court",
        phone: "+91 9876543210",
        donorId: donor._id,
        assignedNgoId: ngo._id,
        status: "Received"
      },
      {
        foodName: "Leftover Buffet Meals",
        quantity: 200,
        pickupAddress: "Grand Hotel",
        phone: "+91 9876543210",
        donorId: donor._id,
        assignedNgoId: ngo._id,
        status: "Received"
      }
    ];

    await Donation.insertMany(mockDonations);
    console.log("Successfully seeded mock data for Accepted and Received status!");
    process.exit(0);
  })
  .catch(err => {
    console.log("Error seeding:", err);
    process.exit(1);
  });

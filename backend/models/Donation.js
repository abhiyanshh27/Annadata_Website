const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  foodName: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, enum: ['Meals', 'KG', 'Pack', 'Litres', 'Pieces'], default: 'Meals' },
  pickupAddress: { type: String, required: true },
  phone: { type: String, required: true },
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Pending', 'Accepted', 'Received', 'Completed', 'Rejected'], default: 'Pending' },
  assignedNgoId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rejectedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);

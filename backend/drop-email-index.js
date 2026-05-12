const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/annadata")
  .then(async () => {
    console.log("Connected to MongoDB");
    try {
      // Drop the old email index
      await User.collection.dropIndex('email_1');
      console.log("Dropped email_1 index successfully!");
    } catch (err) {
      console.log("Error dropping index (it might not exist):", err.message);
    }
    
    try {
      // Ensure the new compound index is built
      await User.syncIndexes();
      console.log("Synced new indexes successfully!");
    } catch (err) {
      console.log("Error syncing indexes:", err.message);
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.log("MongoDB Connection Error: ", err);
    process.exit(1);
  });

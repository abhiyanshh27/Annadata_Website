const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || "mongodb+srv://Abhiyansh:AbhiVaishYansh@cluster0.8jnw7un.mongodb.net/annadata?retryWrites=true&w=majority")
  .then(async () => {
    console.log("Connected. Dropping indexes...");
    try {
      await mongoose.connection.collection('users').dropIndexes();
      console.log("Users indexes dropped.");
    } catch(e) { console.log(e.message); }
    try {
      await mongoose.connection.collection('donations').dropIndexes();
      console.log("Donations indexes dropped.");
    } catch(e) { console.log(e.message); }
    process.exit(0);
  })
  .catch(err => {
    console.log(err);
    process.exit(1);
  });

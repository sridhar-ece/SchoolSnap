const mongoose = require('mongoose');
const Package = require('../models/PackageModel');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Seed default packages if database is empty
    const count = await Package.countDocuments();
    if (count === 0) {
      await Package.create([
        { name: 'Basic Package', price: 499, description: 'Includes 1 Individual Portrait Print (6x8), 2 Wallet Size Prints (2x3), and secure online gallery access.' },
        { name: 'Premium Package', price: 999, description: 'Includes 2 Portrait Prints (8x10 & 6x8), 4 Wallet Size Prints (2x3), High-res Digital Download, and Class Group Photo Print.' },
        { name: 'Deluxe Package', price: 1499, description: 'Includes all Premium items, plus 1 Canvas Textured Desk Print, custom photo calendar sheet, and digital RAW file download.' }
      ]);
      console.log('Seeded default memory packages.');
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

const mongoose = require ('mongoose');
const connectDB = async () => {
    try {
      // Read from environment variable, fallback to config for backward compatibility
      const db = process.env.MONGO_URI || require('config').get('mongoURI');
      await mongoose.connect(db);

      console.log('MongoDB Connected...');
    } catch (error) {
        console.error(error.message);
        //Exit process with failure
        process.exit(1);
    }
}

module.exports =connectDB;

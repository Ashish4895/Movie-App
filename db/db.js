import mongoose from 'mongoose';

const MONGO_URI = 'mongodb+srv://singh543151:uwXtrOZypG52aq7y@cluster0.bkuxpfk.mongodb.net/movies_db?retryWrites=true&w=majority&appName=Cluster0';

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};
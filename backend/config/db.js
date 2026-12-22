import mongoose from 'mongoose';

const connecterDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connecté');
};

export default connecterDB;

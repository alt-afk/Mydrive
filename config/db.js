import mongoose from 'mongoose';

export default function connectDB() {
  mongoose.connect(process.env.MONGO_DB_URI).then(() => {
    console.log("Database connected");
  });
}



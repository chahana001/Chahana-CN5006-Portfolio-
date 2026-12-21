import mongoose from 'mongoose';
export default async function connectDB(){
  await mongoose.connect('mongodb://127.0.0.1:27017/CN5006_Library',{serverSelectionTimeoutMS:5000});
}

import mongoose from 'mongoose';


const connectDB = async () => {
  try {

  await mongoose.connect('mongodb://127.0.0.1:27017/trip-planner');
console.log("mongodb connected");//for checking connection

  }

  catch (e) {
console.error("there was a problem connecting to mongodb",e);
process.exit(1);
  }


}
connectDB();
export default connectDB;
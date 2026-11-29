import mongoose from 'mongoose';


const connectDB = async () => {
  try {

  await mongoose.connect(process.env.MONGO_URI);
console.log("mongodb connected");//for checking connection

  }

  catch (e) {
console.error("there was a problem connecting to mongodb",e);
process.exit(1);
  }


}
connectDB();
export default connectDB;
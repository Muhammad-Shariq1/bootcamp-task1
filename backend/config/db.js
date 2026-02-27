import mongoose  from "mongoose"

const connectDB = async () => {
  console.log("Connecting to MongoDB..."); // <--- Ye line add karein check karne ke liye
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1);
  }
};

export default connectDB; 
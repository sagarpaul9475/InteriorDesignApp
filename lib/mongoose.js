import mongoose from "mongoose"

let isConnected = false // Variable to track the connection status

export const connectToDB = async () => {
  // Set strict query mode for Mongoose to prevent unknown fields
  mongoose.set("strictQuery", true)

  // Check if MongoDB URL exists
  if (!process.env.MONGODB_URL) {
    return console.log("Missing MONGODB_URL in environment variables")
  }

  // If the connection is already established, return without reconnecting
  if (isConnected) {
    console.log("MongoDB connection already established")
    return
  }

  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URL)

    isConnected = true // Set the connection status to true
    console.log("MongoDB connected")
  } catch (error) {
    console.log(error)
  }
}
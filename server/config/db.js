
const mongoose = require("mongoose");
const tls = require("tls");

const secureContext = tls.createSecureContext({
  minVersion: "TLSv1.2",
  maxVersion: "TLSv1.2",
});

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI, {
      tls: true,
      secureContext,
    });

    console.log(
      `MongoDB connected successfully: ${connection.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;

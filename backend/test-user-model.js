
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const testUserModel = async () => {
  try {
    await connectDB();

    const testEmail = `test${Date.now()}@example.com`;

    const user = await User.create({
      name: "Test User",
      email: testEmail,
      password: "TestPass123",
    });

    console.log("User created successfully!");

    const savedUser = await User.findOne({
      email: testEmail,
    }).select("+password");

    console.log(
      "Password hashed:",
      savedUser.password !== "TestPass123"
    );

    const passwordMatch = await savedUser.comparePassword(
      "TestPass123"
    );

    console.log("Password comparison:", passwordMatch);

    await User.deleteOne({ _id: user._id });

    console.log("Temporary test user deleted.");
  } catch (error) {
    console.error("Test failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testUserModel();

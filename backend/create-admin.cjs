
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

// ADMIN ACCOUNT DETAILS
const adminName = "Austin Admin";
const adminEmail = "Austinadmin@gmail.com";
const adminPassword = "Austinadmin12345";

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected!");

    const existingAdmin = await User.findOne({
      email: adminEmail
    });

    if (existingAdmin) {
      console.log("This email already exists.");
      console.log("Existing account role:", existingAdmin.role);
      return;
    }

    const hashedPassword = await bcrypt.hash(
      adminPassword,
      12
    );

    await User.create({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin account created successfully!");
    console.log("Email:", adminEmail);
    console.log("Password:", adminPassword);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();

import { config } from "dotenv";
import { connectDB } from "../lib/db";
import User from "../models/user.model";
config();

const seedUsers = [
  {
    email: "emmawin@gmail.com",
    fullName: "Emma Win",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/1.jpg",
  },
  {
    email: "johnsmith@gmail.com",
    fullName: "John Smith",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/2.jpg",
  },
  {
    email: "sarahlee@gmail.com",
    fullName: "Sarah Lee",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/3.jpg",
  },
  {
    email: "michaelbrown@gmail.com",
    fullName: "Michael Brown",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/4.jpg",
  },
  {
    email: "oliviawilson@gmail.com",
    fullName: "Olivia Wilson",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/5.jpg",
  },
  {
    email: "davidtaylor@gmail.com",
    fullName: "David Taylor",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/6.jpg",
  },
  {
    email: "sophiamartin@gmail.com",
    fullName: "Sophia Martin",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/7.jpg",
  },
  {
    email: "danielanderson@gmail.com",
    fullName: "Daniel Anderson",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/8.jpg",
  },
  {
    email: "isabellathomas@gmail.com",
    fullName: "Isabella Thomas",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/9.jpg",
  },
  {
    email: "williamjackson@gmail.com",
    fullName: "William Jackson",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/10.jpg",
  },
  {
    email: "miawhite@gmail.com",
    fullName: "Mia White",
    password: "1234567",
    profilePic: "https://randomuser.me/api/portraits/11.jpg",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await User.insertMany(seedUsers);
    console.log("Database seeded successfully");
  } catch (error) {
    console.log("Error at seeding database", error);
  }
};

seedDatabase();

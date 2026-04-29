import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils";
import path from "path";
import supabase, { bucketName } from "../lib/supabase";
import { Request, Response } from "express";

export const signup = async (req: Request, res: Response) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password)
    return res.status(400).json({ message: "All fields are required" });
  try {
    //hash password
    const user = await User.findOne({ email: email });
    if (user) return res.status(400).json({ message: "Email already exists!" });
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      email,
      password: hashPassword,
    });
    if (newUser) {
      generateToken(newUser._id.toString(), res);
      await newUser.save();
      res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        profilePic: newUser.profilePic,
      });
    } else {
      return res.status(400).json({ message: "Invalid User Data!" });
    }
  } catch (error) {
    console.log(
      "Error in signup controller : ",
      error instanceof Error ? error.message : String(error),
    );
    return res.status(500).json({ message: "Internal Server Errror" });
  }
};
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials!" });
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid Credentials!" });
    generateToken(user._id.toString(), res);
    console.log("loginSuccessfully");
    res.status(200).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePic: user.profilePic,
    });
  } catch (error) {
    console.log(
      "Error in Login Controller",
      error instanceof Error ? error.message : String(error),
    );
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const logout = (req: Request, res: Response) => {
  try {
    res.clearCookie("jwt");
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log(
      "Error in logout controller",
      error instanceof Error ? error.message : String(error),
    );
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const uploadProfilePic = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    const userId = req.user?._id;

    if (!file) {
      return res.status(400).send({ message: "No file uploaded." });
    }

    // 3. Generate a unique filename
    const fileExt = path.extname(file.originalname);
    const fileName = `${Date.now()}${fileExt}`;
    const filePath = `avatars/${fileName}`;

    // 4. Upload to Supabase Storage
    const { error } = await supabase.storage
      .from(bucketName) // The name of your bucket
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      console.log("Error at upload Profile Pic", error);
      throw error;
    }

    // 5. Get the Public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(bucketName).getPublicUrl(filePath);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: publicUrl },
      { new: true },
    );
    res.status(200).json({
      message: "Upload successful!",
      user: updatedUser, // This is the link you save in your database
    });
  } catch (err) {
    console.log("error in update profile controller", err);
    res.status(500).json({
      error: err instanceof Error ? err.message : String(err),
      message: "Internal server error",
    });
  }
};

export const checkAuth = async (req: Request, res: Response) => {
  try {
    return res.json({ message: "Auth is success", user: req.user }).status(200);
  } catch (error) {
    console.log(
      "Error in checkAuth Controller",
      error instanceof Error ? error.message : String(error),
    );
    return res.status(500).json({ message: "Internal server error" });
  }
};

import type { Response, Express } from "express";
import jwt from "jsonwebtoken";
import supabase, { bucketName } from "./supabase";
import path from "path";

export const generateToken = (userId: string, res: Response) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: "7d",
  });
  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, //in ms for 7 days
    httpOnly: true, // prevent XSS attack
    sameSite: "strict",
    secure: process.env.NODE_ENV !== "development",
  });
  return token;
};

export const uploadImageToSupabase = async (file: Express.Multer.File) => {
  try {
    // 3. Generate a unique filename
    const fileExt = path.extname(file.originalname);
    const fileName = `${Date.now()}${fileExt}`;
    const filePath = `sendedImages/${fileName}`;

    // 4. Upload to Supabase Storage
    const { error } = await supabase.storage
      .from(bucketName) // The name of your bucket
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) throw error;

    // 5. Get the Public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(bucketName).getPublicUrl(filePath);
    console.log(publicUrl, "publicUrl");
    return publicUrl;
  } catch (err) {
    console.log("error in uploadImageToSupabase fn", err);
  }
};

export const uploadBase64ImageToSupabase = async (imageDataUrl: string) => {
  try {
    const matches = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);

    if (!matches) {
      throw new Error("Invalid base64 image format");
    }

    const [, mimeType, base64Data] = matches;
    const extension = mimeType.split("/")[1] ?? "png";
    const fileName = `${Date.now()}.${extension}`;
    const filePath = `sendedImages/${fileName}`;
    const fileBuffer = Buffer.from(base64Data, "base64");

    const { error } = await supabase.storage.from(bucketName).upload(filePath, fileBuffer, {
      contentType: mimeType,
      upsert: false,
    });

    if (error) throw error;

    const {
      data: { publicUrl },
    } = supabase.storage.from(bucketName).getPublicUrl(filePath);

    console.log(publicUrl, "publicUrl");
    return publicUrl;
  } catch (err) {
    console.log("error in uploadBase64ImageToSupabase fn", err);
  }
};

import { Request, Response } from "express";
import User from "../models/user.model";
import Message from "../models/message.model";
import { uploadBase64ImageToSupabase, uploadImageToSupabase } from "../lib/utils";
import { getReceiverSocketId, io } from "../lib/socket";

export const getUsersForSidebar = async (req: Request, res: Response) => {
  try {
    const loggedUserId = req.user?._id;

    const filteredUsers = await User.find({
      _id: { $ne: loggedUserId },
    }).select("-password");
    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log("Error in GetUserForSideBar", (error as Error).message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user?._id;
    const messages = await Message.find({
      $or: [
        {
          senderId: myId,
          receiverId: userToChatId,
        },
        {
          senderId: userToChatId,
          receiverId: myId,
        },
      ],
    });
    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessages", (error as Error).message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { text, image } = req.body;
    const imageFile = req.file;

    const senderId = req.user?._id;
    const { id: receiverId } = req.params;

    let imageUrl;
    if (imageFile) {
      imageUrl = await uploadImageToSupabase(imageFile);
    } else if (typeof image === "string" && image.startsWith("data:image/")) {
      imageUrl = await uploadBase64ImageToSupabase(image);
    }
    console.log(imageUrl);

    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });
    await newMessage.save();

    //todo realtime fun goes here => socket.io

    const receiverSocketId = getReceiverSocketId(receiverId as string);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage", (error as Error).message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

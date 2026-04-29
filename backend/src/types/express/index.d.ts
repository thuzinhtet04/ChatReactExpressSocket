import { Types } from "mongoose";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare global {
  namespace Express {
    interface Request {
      user?: {
        _id: Types.ObjectId;
        email: string;
        fullName: string;
        password: string;
        profilePic: string;
      };
    }
  }
}

export {};

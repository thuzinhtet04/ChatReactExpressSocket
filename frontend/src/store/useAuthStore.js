import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL = import.meta.env.VITE_BASE_URL || "";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  onlineUsers : [],
  socket: null,
  connectSocket: () => {
    const { authUser, socket } = get();
    if (!authUser || socket?.connected) return;

    const socketClient = io(BASE_URL, {
      query: {
        userId: authUser._id,
      },
    });
    socketClient.connect();
    set({ socket: socketClient });

    socketClient.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });
  },
  disconnectSocket: () => {
    const socketClient = get().socket;
    if (socketClient.connected) socketClient.disconnect();
    console.log("disconnect run");
  },
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data.user });
      get().connectSocket();
    } catch (error) {
      console.log("Error checking in checkAuth at useAuthStore : ", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  },
  signup: async (payload) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", payload);
      set({ authUser: res.data });
      toast.success("Signed up successfully");
      get().connectSocket();
    } catch (error) {
      toast.error(error.response.data.message);
      console.log("Error signing up at useAuthStore : ", error);
    } finally {
      set({ isSigningUp: false });
    }
  },
  login: async (payload) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/sign-in", payload);
      console.log(res);
      set({ authUser: res.data });
      toast.success("Signed up successfully");
      get().connectSocket();
      console.log("login success");
    } catch (error) {
      toast.error(error.response.data.message);
      console.log("Error signing up at useAuthStore : ", error);
    } finally {
      set({ isLoggingIn: false });
    }
  },
  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      get().disconnectSocket();
      toast.success("Logged out successfully");
    } catch (error) {
      console.log(error.response.data.message);
    }
  },
  updateProfile: async (payload = {}) => {
    const file = payload.profilePicFile;
    if (!file) {
      toast.error("Please select a profile image first.");
      return;
    }
    set({ isUpdatingProfile: true });
    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await axiosInstance.put(
        "/auth/update-profile-pic",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      set({ authUser: res.data.user });
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
      console.log("Error updating profile at useAuthStore : ", error);
    } finally {
      set({ isUpdatingProfile: false });
    }
  },
}));

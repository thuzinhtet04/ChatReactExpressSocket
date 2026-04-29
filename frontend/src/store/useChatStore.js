import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/user");
      set({ users: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.messages || "Failed to load users");
    } finally {
      set({ isUsersLoading: false });
    }
  },
  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.messages || "Failed to load messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },
  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axiosInstance.post(
        `/messages/send/${selectedUser._id}`,
        messageData,
      );
      set({ messages: [...messages, res.data] });
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  },
  setSelectedUser: (user) => set({ selectedUser: user }),
  subscribeToMessages: () => {
    const { selectedUser } = get();
    const authUser = useAuthStore.getState().authUser;
    if (!selectedUser) return;
    const socketClient = useAuthStore.getState().socket;
    socketClient.on("newMessage", (newMessage) => {
      console.log(newMessage);
      console.log(useAuthStore.getState().authUser);

      const isMyMessage =
        newMessage.senderId === authUser._id &&
        newMessage.receiverId === selectedUser._id;

      const isTheirMessage =
        newMessage.senderId === selectedUser._id &&
        newMessage.receiverId === authUser._id;

      if (!isMyMessage && !isTheirMessage) return;
      set({ messages: [...get().messages, newMessage] });
    });
  },
  unsubscribeToMessages: () => {
    const socketClient = useAuthStore.getState().socket;
    socketClient.off("newMessage");
  },
}));

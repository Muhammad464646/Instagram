import { create } from "zustand";

export const useChatStore = create((set) => ({
  chats: [],
  loading: false,
  error: null,

  getChats: async () => {
    set({ loading: true, error: null });
    try {
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      const res = await fetch("http://37.27.29.18:8003/Chat/get-chats", {
        method: "GET",
        headers: {
          accept: "*/*",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch chats");
      }

      const result = await res.json();

      set({ chats: result.data || [], loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
  getProfile: async () => {
    set({ loading: true, error: null });

    try {
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      const res = await fetch(
        "http://37.27.29.18:8003/UserProfile/get-my-profile",
        {
          method: "GET",
          headers: {
            accept: "*/*",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch profile");
      }

      const result = await res.json();
      set({ profile: result.data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));

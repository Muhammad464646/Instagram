import axiosRequest from "@/lib/axiosRequest";
import axios from "axios";
import { create } from "zustand";

export const useData = create((set, get) => ({
  data: [],
  isLoading: false,
  GetReels: async () => {
    set({ isLoading: true });
    try {
      const response = await axiosRequest.get("/Post/get-reels?PageSize=100");
      console.log("Response from /Post/get-reels:", response);
      const { data } = response;
      set({ data: data.data });
      set({ isLoading: false });
    } catch (error) {
      console.error("Error in GetReels:", error);
      set({ isLoading: false });
    }
  },

  AddLike: async (id, isLiked) => {
    set((state) => ({
      data: state.data.map((reel) => {
        reel.postId === id
          ? {
              ...reel,
              postLike: !reel.postLike,
              postLikeCount: isLiked ? postLikeCount++ : postLikeCount--,
            }
          : reel;
      }),
    }));
    try {
      await axiosRequest.post(`/Post/like-post?postId=${id}`);
      set({ isLoading: false });
    } catch (error) {
      console.error(error);
    }
  },

  GetComments: async () => {},
}));

import axiosRequest from "@/lib/axiosRequest";
import axios from "axios";
import { create } from "zustand";

export const useData = create((set, get) => ({
  data: [],
  isLoading: false,
  isFetching: false,
  GetReels: async () => {
    const { isFetching } = get();
    if (isFetching) return;
    set({ isLoading: true, isFetching: true });
    try {
      const response = await axiosRequest.get("/Post/get-reels?PageSize=100");
      console.log("Response from /Post/get-reels:", response);
      const { data } = response;
      set({ data: data.data });
      set({ isLoading: false });
    } catch (error) {
      console.error("Error in GetReels:", error);
      set({ isLoading: false });
    } finally {
      set({ isLoading: false, isFetching: false });
    }
  },

  AddLike: async (id) => {
    set((state) => ({
      data: state.data.map((reel) => {
        if (reel.postId === id) {
          const liked = !reel.postLike;
          return {
            ...reel,
            postLike: liked,
            postLikeCount: liked
              ? reel.postLikeCount + 1
              : reel.postLikeCount - 1,
          };
        }
        return reel;
      }),
    }));

    try {
      await axiosRequest.post(`/Post/like-post?postId=${id}`);
      set({ isLoading: false });
    } catch (error) {
      console.error(error);
    }
  },

  AddView: async (postId) => {
    try {
      await axiosRequest.post(
        `http://37.27.29.18:8003/Post/view-post?postId=${postId}`
      );
    } catch (error) {
      console.error(error);
      
      
    }
  },


  AddComment: async () => {},
}));

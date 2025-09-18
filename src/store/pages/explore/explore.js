import axios from "axios";
import { create } from "zustand";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Heart, HeartIcon, MessageCircle, Send } from "lucide-react";

const API = "http://37.27.29.18:8003/Post/get-posts";
export const sendIcon = <Send />;
export const heartIcon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-red-500"> <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" /> </svg>;
export const commentIcon = <MessageCircle />;
export const emptyLike = <HeartIcon />
export const useDataExplore = create((set, get) => ({
    data: [],
    isLoading: false,
    comments: [],

    GetExplore: async () => {
        set({ isLoading: true });
        try {
            const token = localStorage.getItem("access_token");
            if (!token) return;

            const response = await axios.get(API, {
                headers: { Authorization: `Bearer ${token}` },
            });

            set({ data: response.data.data, isLoading: false });
        } catch (error) {
            console.error(error);
            set({ isLoading: false });
        }
    },

    GetComments: async (postId) => {
        try {
            const token = localStorage.getItem("access_token");
            if (!token) return;

            const response = await axios.get(
                `http://37.27.29.18:8003/Comment/get-comments?postId=${postId}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            set({ comments: response.data.data });
        } catch (error) {
            console.error("Ошибка при загрузке комментариев:", error);
        }
    },

    postLike: async (postId) => {
        try {
            const token = localStorage.getItem("access_token");
            if (!token) return;

            await axios.post(
                `http://37.27.29.18:8003/Post/like-post?postId=${postId}`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            set((state) => ({
                data: state.data.map((post) =>
                    post.postId === postId
                        ? { ...post, postLikeCount: post.postLikeCount + 1 }
                        : post
                ),
            }));
        } catch (error) {
            console.error("Ошибка при лайке:", error);
        }
    },
}));

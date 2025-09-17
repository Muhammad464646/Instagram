import axios from "axios";
import { create } from "zustand";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Heart, MessageCircle, Send } from "lucide-react";
const API = "http://37.27.29.18:8003/Post/get-posts";

export const sendIcon = <Send />
export const heartIcon = <Heart />;
export const commentIcon = <MessageCircle />
export const useData = create((set) => ({
    data: [],
    isLoading: false,
    GetExplore: async () => {
        set({ isLoading: true });
        try {
            const token = localStorage.getItem("access_token");

            if (!token) {
                console.error("Нет access_token в localStorage");
                set({ isLoading: false });
                return;
            }

            const response = await axios.get(API, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const { data } = response;
            set({ data: data.data, isLoading: false });
        } catch (error) {
            console.error(error);
            set({ isLoading: false });
        }
    },
}));

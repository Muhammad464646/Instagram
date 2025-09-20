import { create } from "zustand";
import axios from "axios";

export const useSubscribers = create((set, get) => ({
  data: [],
  loading: false,
  error: null,

  // Получаем подписчиков
  getSubscribers: async () => {
    set({ loading: true, error: null });

    try {
      const { data } = await axios.get(
        `http://37.27.29.18:8003/FollowingRelationShip/get-subscribers?UserId=${localStorage.getItem(
          "userID"
        )}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      set({ data: data.data, loading: false });
    } catch (err) {
      console.error("Ошибка загрузки подписчиков:", err);
      set({ error: "Ошибка загрузки подписчиков", loading: false });
    }
  },

  // Подписка / отписка
  followToUser: async (userId, isSubscriber) => {
    // Оптимистичное обновление
    set((state) => ({
      data: state.data.map((user) =>
        user.userShortInfo.id === userId
          ? {
              ...user,
              userShortInfo: {
                ...user.userShortInfo,
                isSubscriber: !isSubscriber,
              },
            }
          : user
      ),
    }));

    try {
      if (isSubscriber) {
        // отписка
        await axios.delete(
          `http://37.27.29.18:8003/FollowingRelationShip/delete-following-relation-ship?followingUserId=${userId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
      } else {
        // подписка
        await axios.post(
          `http://37.27.29.18:8003/FollowingRelationShip/add-following-relation-ship?followingUserId=${userId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
      }
    } catch (err) {
      console.error("Ошибка обновления подписки:", err);

      // откат если ошибка
      set((state) => ({
        data: state.data.map((user) =>
          user.userShortInfo.id === userId
            ? {
                ...user,
                userShortInfo: {
                  ...user.userShortInfo,
                  isSubscriber, // возвращаем старое значение
                },
              }
            : user
        ),
      }));
    }
  },
}));
export const usePosts = create((set, get) => ({
  data: [],
  loading: false,
  error: null,

  // Получаем подписчиков
  getPosts: async () => {
    set({ loading: true, error: null });

    try {
      const { data } = await axios.get(
        `http://37.27.29.18:8003/Post/get-post-by-id?id=${localStorage.getItem(
          "userID"
        )}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      set({ data: data.data, loading: false });
    } catch (err) {
      console.error("Ошибка загрузки постов:", err);
      set({ error: "Ошибка загрузки постов", loading: false });
    }
  },
}));

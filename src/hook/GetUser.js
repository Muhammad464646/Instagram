import { create } from "zustand"
import axios from "axios"
import axiosRequest from "@/lib/axiosRequest"

export const useUserStore = create((set) => ({
  users: [],
  loading: false,
  error: null,

  searchUsers: async (search) => {
    if (!search) {
      set({ users: [] })
      return
    }

    set({ loading: true, error: null })
    try {
      const res = await axiosRequest.get(`http://37.27.29.18:8003/User/get-users?UserName=${search}`)
      set({ users: res.data.data, loading: false })
    } catch (err) {
      set({ loading: false, error: err.message })
    }
  },
  AddSearchHystory: async (name) => {
    set({ loading: true, error: null })
    try {
      await axiosRequest.post(`http://37.27.29.18:8003/User/add-search-history?Text=${name}`)
    } catch (error) {
      console.error(error);
    }
  },
}))




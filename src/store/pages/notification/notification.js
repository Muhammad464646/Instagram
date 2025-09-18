import axios from 'axios'
import { create } from 'zustand'

export const useSubscribers = create(set => ({
    data: null,

    getSubscribers: async () => {
        try {
            const { data } = await axios.get(
                `http://37.27.29.18:8003/FollowingRelationShip/get-subscribers?UserId=${localStorage.getItem('userID')}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
                    },
                }
            )

            
            set({ data: data.data })
        } finally {
        }
    }
}))


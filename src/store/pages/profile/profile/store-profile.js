import axios from 'axios'
import { create } from 'zustand'

export const useProfiles = create(set => ({
	data: null,

	getMyProfile: async () => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/UserProfile/get-my-profile',
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ data: data.data })
		} finally {
		}
	},

	getUserProfile: async id => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/UserProfile/get-user-profile-by-id?id=' + id,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ data: data.data })
		} finally {
		}
	},
}))

export const usePosts = create(set => ({
	data: null,
	get_my_Posts: async () => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/Post/get-my-posts',
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ data })
		} catch (error) {}
	},

	get_other_Posts: async id => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/Post/get-posts?UserId=' + id,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ data: data.data })
		} catch (error) {}
	},
}))

export const useMy_Profile = create(set => ({
	subscribers: null,
	subscribtions: null,
	getSubscribtions: async id => {
		try {
			const {data} = ax
		} catch (error) {}
	},

	getSubscribers: async (pathname, id) => {
		try {
			const { data } = await axios.get(
				`http://37.27.29.18:8003/FollowingRelationShip/get-subscribers?UserId=${
					!['/profile/posts', '/profile/saved', '/profile/tagged'].includes(
						pathname
					)
						? id
						: localStorage.getItem('userID')
				}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ subscribers: data?.data })
		} catch (error) {}
	},
}))

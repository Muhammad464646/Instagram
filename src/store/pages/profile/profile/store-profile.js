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

	dontFollowUser: async id => {
		try {
			await axios.delete(
				'http://37.27.29.18:8003/FollowingRelationShip/delete-following-relation-ship?followingUserId=' +
					id,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
		} catch {}
	},

	followUser: async id => {
		try {
			await axios.post(
				'http://37.27.29.18:8003/FollowingRelationShip/add-following-relation-ship?followingUserId=' +
					id,
				{},
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			const { data } = await axios.get(
				'http://37.27.29.18:8003/FollowingRelationShip/get-subscriptions?UserId=' +
					id,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ subscribtions: data?.data })
		} catch (error) {}
	},

	getSubscribtions: async id => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/FollowingRelationShip/get-subscriptions?UserId=' +
					id,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ subscribtions: data?.data })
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

export const useGet_Storyes = create(set => ({
	stories: null,
	my_story: null,
	get_storyes: async () => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/Story/get-stories',
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ stories: data })
		} catch (error) {}
	},
	get_other_storyes: async id => {
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/Story/get-user-stories/' + id,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ stories: data?.data })
		} catch (error) {}
	},
}))

import axios from 'axios'
import { create } from 'zustand'

export const useProfiles = create(set => ({
	data: null,
	getMyProfileLoading: false,
	getUserProfileLoading: false,

	getMyProfile: async () => {
		set({ getMyProfileLoading: true })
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
			set({ getMyProfileLoading: false })
		}
	},

	getUserProfile: async id => {
		set({ getUserProfileLoading: true })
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
			set({ getUserProfileLoading: false })
		}
	},
}))

export const usePosts = create(set => ({
	data: null,
	getMyPostsLoading: false,
	getOtherPostsLoading: false,
	getFollowingPostsLoading: false,
	addPostLoading: false,
	deletePostLoading: false,
	likePostLoading: false,
	viewPostLoading: false,
	addCommentLoading: false,
	deleteCommentLoading: false,
	addFavoriteLoading: false,

	get_my_Posts: async () => {
		set({ getMyPostsLoading: true })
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
		} finally {
			set({ getMyPostsLoading: false })
		}
	},

	get_other_Posts: async id => {
		set({ getOtherPostsLoading: true })
		try {
			const { data } = await axios.get(
				`http://37.27.29.18:8003/Post/get-posts?UserId=${id}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ data: data.data })
		} finally {
			set({ getOtherPostsLoading: false })
		}
	},

	get_following_Posts: async ({
		UserId,
		PageNumber = 1,
		PageSize = 10,
	} = {}) => {
		set({ getFollowingPostsLoading: true })
		try {
			const { data } = await axios.get(
				`http://37.27.29.18:8003/Post/get-following-post?UserId=${UserId}&PageNumber=${PageNumber}&PageSize=${PageSize}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ data: data.data })
		} finally {
			set({ getFollowingPostsLoading: false })
		}
	},

	add_post: async (payload, pathname) => {
		set({ addPostLoading: true })
		try {
			await axios.post('http://37.27.29.18:8003/Post/add-post', payload, {
				headers: {
					Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					'Content-Type': 'multipart/form-data',
				},
			})
			if (
				pathname === '/profile' ||
				pathname === '/profile/posts' ||
				pathname === '/profile/saved'
			) {
				const { data } = await axios.get(
					'http://37.27.29.18:8003/Post/get-my-posts',
					{
						headers: {
							Authorization: `Bearer ${localStorage.getItem('access_token')}`,
						},
					}
				)
				set({ data })
			}
		} finally {
			set({ addPostLoading: false })
		}
	},

	delete_post: async id => {
		set({ deletePostLoading: true })
		try {
			await axios.delete(`http://37.27.29.18:8003/Post/delete-post?id=${id}`, {
				headers: {
					Authorization: `Bearer ${localStorage.getItem('access_token')}`,
				},
			})
		} finally {
			set({ deletePostLoading: false })
		}
	},

	like_post: async postId => {
		set({ likePostLoading: true })
		try {
			await axios.post(
				`http://37.27.29.18:8003/Post/like-post?postId=${postId}`,
				{},
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
		} finally {
			set({ likePostLoading: false })
		}
	},

	view_post: async postId => {
		set({ viewPostLoading: true })
		try {
			await axios.post(
				`http://37.27.29.18:8003/Post/view-post?postId=${postId}`,
				{},
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
		} finally {
			set({ viewPostLoading: false })
		}
	},

	add_comment: async ({ postId, comment }) => {
		set({ addCommentLoading: true })
		try {
			const { data } = await axios.post(
				`http://37.27.29.18:8003/Post/add-comment`,
				{ postId, comment },
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			return data
		} finally {
			set({ addCommentLoading: false })
		}
	},

	delete_comment: async commentId => {
		set({ deleteCommentLoading: true })
		try {
			await axios.delete(
				`http://37.27.29.18:8003/Post/delete-comment?commentId=${commentId}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
		} finally {
			set({ deleteCommentLoading: false })
		}
	},

	add_post_favorite: async postId => {
		set({ addFavoriteLoading: true })
		try {
			await axios.post(
				`http://37.27.29.18:8003/Post/add-post-favorite`,
				{ postId },
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
		} finally {
			set({ addFavoriteLoading: false })
		}
	},
}))

export const useMy_Profile = create(set => ({
	subscribers: null,
	subscribtions: null,
	MYsubscribtions: null,
	getSubscribtionsLoading: false,
	getSubscribersLoading: false,
	followUserLoading: {},
	dontFollowUserLoading: {},

	followUser: async id => {
		set(state => ({
			followUserLoading: { ...state.followUserLoading, [id]: true },
		}))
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
					localStorage.getItem('userID'),
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ MYsubscribtions: data?.data })
		} finally {
			set(state => {
				const loading = { ...state.followUserLoading }
				delete loading[id]
				return { followUserLoading: loading }
			})
		}
	},

	dontFollowUser: async id => {
		set(state => ({
			dontFollowUserLoading: { ...state.dontFollowUserLoading, [id]: true },
		}))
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
			const { data } = await axios.get(
				'http://37.27.29.18:8003/FollowingRelationShip/get-subscriptions?UserId=' +
					localStorage.getItem('userID'),
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ MYsubscribtions: data?.data })
		} finally {
			set(state => {
				const loading = { ...state.dontFollowUserLoading }
				delete loading[id]
				return { dontFollowUserLoading: loading }
			})
		}
	},

	updateSubscriptionState: (userId, isFollow) =>
		set(state => ({
			MYsubscribtions: isFollow
				? [...(state.MYsubscribtions || []), { userShortInfo: { userId } }]
				: (state.MYsubscribtions || []).filter(
						u => u.userShortInfo?.userId !== userId
				  ),
		})),

	getSubscribtions: async (pathname, id) => {
		set({ getSubscribtionsLoading: true })
		try {
			const { data } = await axios.get(
				`http://37.27.29.18:8003/FollowingRelationShip/get-subscriptions?UserId=${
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
			set({ subscribtions: data?.data })
		} finally {
			set({ getSubscribtionsLoading: false })
		}
	},

	getMySubscribtions: async () => {
		set({ getSubscribtionsLoading: true })
		try {
			const { data } = await axios.get(
				`http://37.27.29.18:8003/FollowingRelationShip/get-subscriptions?UserId=${localStorage.getItem(
					'userID'
				)}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ MYsubscribtions: data?.data })
		} finally {
			set({ getSubscribtionsLoading: false })
		}
	},

	getSubscribers: async (pathname, id) => {
		set({ getSubscribersLoading: true })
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
		} finally {
			set({ getSubscribersLoading: false })
		}
	},

	updateSubscriptionState: (userId, isFollow) =>
		set(state => ({
			subscribtions: isFollow
				? [...(state.subscribtions || []), { userId }]
				: (state.subscribtions || []).filter(u => u.userId !== userId),
		})),
}))

export const useGet_Storyes = create(set => ({
	stories: null,
	getStoryesLoading: false,
	getOtherStoryesLoading: false,

	get_storyes: async () => {
		set({ getStoryesLoading: true })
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
		} finally {
			set({ getStoryesLoading: false })
		}
	},
	get_other_storyes: async id => {
		set({ getOtherStoryesLoading: true })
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
		} finally {
			set({ getOtherStoryesLoading: false })
		}
	},
}))

export const useFav = create(set => ({
	favourite: null,
	getFavLoading: false,

	getFav: async () => {
		set({ getFavLoading: true })
		try {
			const { data } = await axios.get(
				'http://37.27.29.18:8003/UserProfile/get-post-favorites?PageSize=1000',
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem('access_token')}`,
					},
				}
			)
			set({ favourite: data.data })
		} finally {
			set({ getFavLoading: false })
		}
	},
}))

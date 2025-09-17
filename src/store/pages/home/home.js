// store/postStore.js
import axiosRequest from '@/lib/axiosRequest'
import { create } from 'zustand'
// store/pages/home/home.js

const usePostStore = create((set, get) => ({
	posts: [],
	loading: false,
	error: null,
	users: [],

	// 👇 Добавляем глобальное состояние — какой пост сейчас играет
	currentlyPlayingPostId: null,

	setCurrentlyPlayingPostId: postId => {
		set({ currentlyPlayingPostId: postId })
	},

	getCurrentlyPlayingPostId: () => get().currentlyPlayingPostId,

	// ... остальные функции (toggleLike, toggleFavorite, fetchPosts)

	toggleLike: async postId => {
		set(state => {
			const updatedPosts = state.posts.map(post =>
				post.postId === postId
					? {
							...post,
							postLike: !post.postLike,
							postLikeCount: post.postLikeCount + (post.postLike ? -1 : 1), // если лайк уже был, убираем
					  }
					: post
			)
			return { posts: updatedPosts }
		})
		try {
			// находим пост, чтобы узнать его новое состояние
			const currentPost = get().posts.find(p => p.postId === postId)

			if (currentPost?.postLike) {
				// если теперь в избранном → like-post
				await axiosRequest.post(`/Post/like-post?postId=${postId}`)
				await get().fetchPosts()
			} else {
				await axiosRequest.post(`/Post/like-post?postId=${postId}`)
				await get().fetchPosts()
			}
		} catch (err) {
			console.error('Ошибка при изменении избранного:', err)
			// откатим состояние, если запрос упал
			set(state => ({
				posts: state.posts.map(post =>
					post.postId === postId ? { ...post, postLike: !post.postLike } : post
				),
			}))
		}
	},

	toggleFavorite: async postId => {
		set(state => ({
			posts: state.posts.map(post =>
				post.postId === postId
					? {
							...post,
							postFavorite: !post.postFavorite,
					  }
					: post
			),
		}))
		await axiosRequest.post(`/Post/add-post-favorite`, { postId: postId })
		await get().fetchPosts()
	},

	fetchPosts: async () => {
		set({ loading: true, error: null })
		try {
			const response = await axiosRequest.get(`/Post/get-posts`)

			// `/Post/get-posts?UserId=${
			// 	JSON.parse(atob(localStorage.getItem('access_token')?.split('.')[1]))
			// 		?.sid
			// }`
			set({ posts: response.data.data, loading: false })
		} catch (err) {
			set({ error: 'Ошибка загрузки постов', loading: false })
		}
	},
	fetchUsers: async (user = 10) => {
		try {
			const response = await axiosRequest.get(
				`/User/get-users?PageSize=${user}`
			)
			const usersData = response.data.data

			if (!Array.isArray(usersData)) {
				throw new Error('Response data is not an array')
			}

			const followedCheckData = await Promise.all(
				usersData.map(async element => {
					const resFollow = await axiosRequest.get(
						`/UserProfile/get-is-follow-user-profile-by-id?followingUserId=${element.id}`
					)

					return {
						...element,
						isSubscriber: !!resFollow.data.data.isSubscriber,
					}
				})
			)

			set({ users: followedCheckData })
		} catch (err) {
			console.error(err)
			set({ error: 'Ошибка загрузки постов' })
		}
	},

	addComment: async comment => {
		set({ loading: true, error: null })
		try {
			await axiosRequest.post('/Post/add-comment', comment)
			set({ loading: false })
			await get().fetchPosts()
		} catch (err) {
			set({ error: 'Ошибка загрузки постов', loading: false })
		}
	},

	followToUser: async (userId, isSubscriber) => {
		set({ loading: true, error: null })

		// Оптимистично меняем состояние сразу
		set(state => ({
			users: state.users.map(user =>
				user.id === userId ? { ...user, isSubscriber: !isSubscriber } : user
			),
		}))

		try {
			if (isSubscriber) {
				// Если уже подписан → делаем DELETE (отписка)
				await axiosRequest.delete(
					`/FollowingRelationShip/delete-following-relation-ship?followingUserId=${userId}`
				)
			} else {
				// Если не подписан → делаем POST (подписка)
				await axiosRequest.post(
					`/FollowingRelationShip/add-following-relation-ship?followingUserId=${userId}`
				)
			}

			set({ loading: false })
			await get().fetchPosts()
			await get().fetchUsers()
		} catch (err) {
			console.error(err)
			set({ error: 'Ошибка обновления подписки', loading: false })
			// В случае ошибки откатываем состояние
			set(state => ({
				users: state.users.map(user =>
					user.id === userId ? { ...user, isSubscriber } : user
				),
			}))
		}
	},
}))
export default usePostStore

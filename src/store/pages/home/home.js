// store/postStore.js
import axiosRequest from '@/lib/axiosRequest'
import { create } from 'zustand'
// store/pages/home/home.js

const usePostStore = create((set, get) => ({
	posts: [],
	loading: false,
	error: null,
	users: [],
	stories: [],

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
							postLikeCount: post.postLikeCount + (post.postLike ? -1 : 1),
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
				// await get().fetchPosts()
			} else {
				await axiosRequest.post(`/Post/like-post?postId=${postId}`)
				// await get().fetchPosts()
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
		// await get().fetchPosts()
	},

	fetchPosts: async () => {
		set({ loading: true, error: null })
		try {
			const response2 = await axiosRequest.get(
				`/Post/get-posts?UserId=${
					JSON.parse(atob(localStorage.getItem('access_token')?.split('.')[1]))
						?.sid
				}`
			)
			const filteredPosts2 = response2.data.data.filter(
				el => el.userImage != '' && el.userImage != null
			)
			if (filteredPosts2.length <= 1) {
				const response = await axiosRequest.get(
					`/Post/get-posts?PageSize=50`
				)
				const filteredPosts = response.data.data.filter(
					el => el.userImage != '' && el.userImage != null
				)
				console.log('no')

				set({ posts: filteredPosts, loading: false })
			} else {
				
				// set({ posts: filteredPosts, loading: false })
			}
		} catch (err) {
			set({ error: 'Ошибка загрузки постов', loading: false })
		}
	},
	fetchStories: async () => {
		set({ loading: true, error: null })
		try {
			const response = await axiosRequest.get(`/Story/get-stories`)

			const filtered = response.data.filter(el => el.stories.length != 0)

			set({ stories: filtered, loading: false })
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
		const sid = JSON.parse(
			atob(localStorage.getItem('access_token')?.split('.')[1])
		)?.sid

		const newComment = {
			postCommentId: Date.now(), // или crypto.randomUUID()
			userId: sid,
			userName: JSON.parse(
				atob(localStorage.getItem('access_token')?.split('.')[1])
			)?.name,
			userImage: 'bfc78865-5de7-449c-8f06-a030a721dc3b.png',
			dateCommented: new Date().toISOString(), // текущая дата
			comment: comment.comment,
		}

		set(state => ({
			posts: state.posts.map(post =>
				post.postId === comment.postId
					? {
							...post,
							comments: [newComment, ...(post.comments || [])],
							commentCount: (post.commentCount = post.commentCount + 1),
					  }
					: post
			),
		}))

		console.log(newComment)

		try {
			await axiosRequest.post('/Post/add-comment', comment)
			// set({ loading: false })
			// await get().fetchPosts()
		} catch (err) {
			set({ error: 'Ошибка загрузки постов', loading: false })
			// Опционально: откатить optimistic update
		}
	},
	followToUser: async (userId, isSubscriber) => {
		// set({ loading: true, error: null })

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

			// set({ loading: false })
			// await get().fetchPosts()
			// await get().fetchUsers()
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

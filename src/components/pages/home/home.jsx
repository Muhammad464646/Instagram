// components/PostCardHomePage.jsx
'use client'

import usePostStore from '@/store/pages/home/home'
import { API_IMAGE } from '@/utils/config'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import MoreMenuModal from './moreInfoButton'
import ShareModal from './shareModal'

const PostCardHomePage = ({ post }) => {
	const videoRef = useRef(null)
	const [commentOpenAll, setCommentOpenAll] = useState(false)
	const {
		currentlyPlayingPostId,
		setCurrentlyPlayingPostId,
		toggleLike,
		toggleFavorite,
		addComment,
	} = usePostStore()

	const [isClient, setIsClient] = useState(false)
	const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
	const [descFull, setDescFull] = useState('')
	const [commentText, setCommentText] = useState('')
	const [shareModalOpenClose, setShareModalOpenClose] = useState(false)
	const [moreModalOpen, setMoreModalOpen] = useState(false)
	function timeAgo(dateString = '2025-08-20T13:39:40.836478Z') {
		// Убираем лишние микросекунды → только до 3 знаков
		// dateString = dateString?.replace(/(\.\d{3})\d+Z$/, '$1Z')

		const date = new Date(dateString)
		const now = new Date()
		const diffMs = now - date

		const seconds = Math.floor(diffMs / 1000)
		const minutes = Math.floor(seconds / 60)
		const hours = Math.floor(minutes / 60)
		const days = Math.floor(hours / 24)

		if (days > 0) return `${days} дн. назад`
		if (hours > 0) return `${hours} ч. назад`
		if (minutes > 0) return `${minutes} мин. назад`
		return `${seconds} сек. назад`
	}
	useEffect(() => {
		if (post?.content) {
			setDescFull(
				post.content.length > 20
					? post.content.slice(0, 20) + '...ещё'
					: post.content
			)
		}
		localStorage.setItem('postId',post.postId)
	}, [post])
	function textFull(text) {
		setDescFull(text)
	}
	const isPlaying = currentlyPlayingPostId === post.postId

	useEffect(() => {
		setIsClient(true)
	}, [])

	useEffect(() => {
		if (post.images.length > 1) {
			const interval = setInterval(() => {
				setCurrentMediaIndex(prev => (prev + 1) % post.images.length)
			}, 5000)
			return () => clearInterval(interval)
		}
	}, [post.images])

	useEffect(() => {
		return () => {
			if (videoRef.current && isPlaying) {
				videoRef.current.pause()
				setCurrentlyPlayingPostId(null)
			}
		}
	}, [isPlaying])

	useEffect(() => {
		if (videoRef.current && currentlyPlayingPostId !== post.postId) {
			videoRef.current.pause()
		}
	}, [currentlyPlayingPostId, post.postId])

	const handlePlayPause = () => {
		const video = videoRef.current
		if (!video) return

		if (isPlaying) {
			video.pause()
			setCurrentlyPlayingPostId(null)
		} else {
			setCurrentlyPlayingPostId(post.postId)
			video.play().catch(error => {
				console.warn('Ошибка воспроизведения:', error)
				setCurrentlyPlayingPostId(null)
			})
		}
	}
	const [isMutedVoice, setIsMutedVoice] = useState(false)
	const handleMuted = () => {
		const video = videoRef.current
		video.muted = isMutedVoice
		setIsMutedVoice(!isMutedVoice)
	}

	const handleLikeClick = () => {
		toggleLike(post.postId)
	}

	const handleFavoriteClick = () => {
		toggleFavorite(post.postId)
	}

	const handleNextMedia = () => {
		setCurrentMediaIndex(prev => (prev + 1) % post.images.length)
	}

	const handlePrevMedia = () => {
		setCurrentMediaIndex(
			prev => (prev - 1 + post.images.length) % post.images.length
		)
	}

	const currentMedia = post.images[currentMediaIndex]
	const isVideo = currentMedia?.endsWith('.mp4')

	return (
		<div className='border-b border-gray-200 p-4 max-sm:p-1'>
			<div className='text-xs text-gray-500 mb-1'></div>
			{shareModalOpenClose && <ShareModal />}
			{moreModalOpen && (
				<MoreMenuModal
					isOpen={moreModalOpen}
					onClose={() => setMoreModalOpen(false)}
				/>
			)}
			<div className='flex items-center mb-3'>
				<div className='w-11.5 h-11.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 rounded-full flex justify-center items-center'>
					<Image
						src={`${API_IMAGE}/${post.userImage}`}
						alt={post.userName}
						width={40}
						height={40}
						className='rounded-full w-10 h-10 object-cover bg-amber-50 border'
					/>
				</div>

				<div className='ml-3 flex-1'>
					<Link href={`/profile/${post.userId}`}>
						<p className='font-semibold text-sm'>{post.userName}</p>
					</Link>
					<p className='text-xs text-gray-500'>
						{new Date(post.datePublished).toLocaleDateString('ru-RU')}{' '}
						{post.country || 'Таджикистан'}
					</p>
				</div>
				<button
					onClick={() => setMoreModalOpen(true)}
					className='text-gray-400 hover:text-gray-600'
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
						className='w-5 h-5'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z'
						/>
					</svg>
				</button>
			</div>

			<div className='relative h-[600px] w-[530px] max-sm:w-full aspect-video mb-3 bg-black rounded-lg border border-slate-300'>
				{isVideo ? (
					<video
						ref={videoRef}
						src={`${API_IMAGE}/${currentMedia}`}
						className='w-full h-full object-cover shadow-2xl rounded'
						loop
						playsInline
						onClick={handlePlayPause}
					>
						<track kind='captions' srcLang='en' label='English' />
					</video>
				) : (
					<Image
						src={`${API_IMAGE}/${currentMedia}`}
						alt='Post image'
						fill
						className='object-cover'
					/>
				)}

				{/* Play/Pause Button */}
				{isVideo && (
					<button
						className='absolute inset-0 flex items-center justify-center bg-opacity-20 w-[30px] h-[30px] top-[93%] left-[10px] bg-slate-500 rounded-full opacity-0 group-hover:opacity-75'
						onClick={() => handleMuted()}
					>
						<img
							src={
								isMutedVoice
									? 'https://www.svgrepo.com/show/74628/speaker-sound-muted.svg'
									: 'https://images.icon-icons.com/2645/PNG/512/volume_up_icon_159763.png'
							}
							alt='звук'
							width={20}
							height={20}
							className='rounded-full w-5 h-5 object-cover invert'
						/>
					</button>
				)}
				{isVideo && (
					<button
						onClick={handlePlayPause}
						className='absolute inset-0 flex items-center justify-center bg-opacity-20 w-[50px] h-[50px] top-[45%] left-[45%] bg-slate-500 rounded-full opacity-0 group-hover:opacity-75'
					>
						{isPlaying ? (
							<svg
								xmlns='http://www.w3.org/2000/svg'
								fill='white'
								viewBox='0 0 24 24'
								className='w-8 h-8'
							>
								<path d='M6 4h4v16H6V4zm8 0h4v16h-4V4z' />
							</svg>
						) : (
							<svg
								xmlns='http://www.w3.org/2000/svg'
								fill='white'
								viewBox='0 0 24 24'
								className='w-8 h-8'
							>
								<path d='M8 5v14l11-7z' />
							</svg>
						)}
					</button>
				)}

				{/* Carousel Controls (если >1 медиа) */}
				{post.images.length > 1 && (
					<>
						<button
							onClick={handlePrevMedia}
							className='absolute left-4 top-1/2 -translate-y-1/2
             w-10 h-10 rounded-full flex items-center justify-center
             bg-gradient-to-r from-gray-800/70 to-gray-600/70
             text-white shadow-lg backdrop-blur-sm
             hover:from-gray-700/90 hover:to-gray-500/90
             transition-all duration-300 ease-in-out
             hover:scale-110 active:scale-95'
						>
							←
						</button>

						<button
							onClick={handleNextMedia}
							className='absolute right-4 top-1/2 -translate-y-1/2
             w-10 h-10 rounded-full flex items-center justify-center
             bg-gradient-to-r from-gray-800/70 to-gray-600/70
             text-white shadow-lg backdrop-blur-sm
             hover:from-gray-700/90 hover:to-gray-500/90
             transition-all duration-300 ease-in-out
             hover:scale-110 active:scale-95'
						>
							→
						</button>

						<div className='absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1'>
							{post.images.map((_, index) => (
								<button
									key={index}
									onClick={() => setCurrentMediaIndex(index)}
									className={`w-2 h-2 rounded-full ${
										index === currentMediaIndex ? 'bg-white' : 'bg-gray-500'
									}`}
								/>
							))}
						</div>
					</>
				)}
			</div>

			{/* Caption */}
			<div className='mb-2'>
				<p className='font-semibold text-sm'>{post.title}</p>
				{post.content && (
					<p
						className='text-sm text-gray-700 mt-1 cursor-pointer'
						onClick={() => textFull(post.content)}
					>
						{descFull}
					</p>
				)}
			</div>

			{/* Actions */}
			<div className='flex items-center justify-between mb-2'>
				<div className='flex items-center space-x-4'>
					<button
						onClick={handleLikeClick}
						className='text-gray-500 hover:text-red-500 transition-colors'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							fill={post.postLike ? 'red' : 'none'}
							stroke='currentColor'
							viewBox='0 0 24 24'
							className='w-6 h-6'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
							/>
						</svg>
					</button>
					<button
						onClick={() => setCommentOpenAll(!commentOpenAll)}
						className='text-gray-500 hover:text-blue-500 transition-colors'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							stroke='currentColor'
							viewBox='0 0 24 24'
							className='w-6 h-6'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.338-3.127A7.5 7.5 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
							/>
						</svg>
					</button>
					<button
						className='text-gray-500 hover:text-green-500 transition-colors'
						onClick={() => setShareModalOpenClose(!shareModalOpenClose)}
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							stroke='currentColor'
							viewBox='0 0 24 24'
							className='w-6 h-6'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z'
							/>
						</svg>
					</button>
				</div>
				<button
					onClick={handleFavoriteClick}
					className='text-gray-800 hover:text-black transition-colors'
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						fill={post.postFavorite ? 'black' : 'none'}
						stroke='currentColor'
						viewBox='0 0 24 24'
						className='w-6 h-6'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M5 5a2 2 0 012-2h10a2 2 0 012 2v14l-5-2.5L5 19V5z'
						/>
					</svg>
				</button>
			</div>

			{/* Like count and comments */}
			<div className='text-sm text-gray-600 mb-2'>
				<span className='font-semibold'>{post.postLikeCount} лайков</span>
				{post.commentCount > 1 && (
					<span className='mx-1'>
						• {post.commentCount} комментарий
						{post.commentCount !== 1 ? 'ев' : ''}
					</span>
				)}
			</div>
			{post.commentCount > 0 && (
				<>
					<p
						className='mb-[10px] text-slate-500 hover:text-slate-800 transition cursor-pointer'
						onClick={() => setCommentOpenAll(!commentOpenAll)}
					>
						{commentOpenAll ? 'Close' : 'View'} all {post.commentCount} comments
					</p>
				</>
			)}
			{commentOpenAll && (
				<div className='text-sm text-gray-700 mb-2'>
					{post.comments?.map(comment => (
						<div key={comment.postCommentId} className='flex items-start mb-1'>
							<Image
								src={`${API_IMAGE}/${comment.userImage}`}
								alt={comment.userName}
								width={20}
								height={20}
								className='rounded-full w-5 h-5 object-cover'
							/>
							<div className='ml-2'>
								<span className='font-semibold'>{comment.userName}</span>
								<span className='text-gray-600'> {comment.comment}</span>
								<p>{timeAgo(comment.dateCommented)}</p>
							</div>
						</div>
					))}
				</div>
			)}
			{/* Comments */}
			{!commentOpenAll && post.comments.length > 0 && (
				<div className='text-sm text-gray-700 mb-2'>
					{post.comments.slice(0, 1)?.map(comment => (
						<div key={comment.postCommentId} className='flex items-start mb-1'>
							<Image
								src={`${API_IMAGE}/${comment.userImage}`}
								alt={comment.userName}
								width={20}
								height={20}
								className='rounded-full w-5 h-5 object-cover'
							/>
							<div className='ml-2'>
								<span className='font-semibold'>{comment.userName}</span>
								<span className='text-gray-600'> {comment.comment}</span>
								<p>{timeAgo(comment.dateCommented)}</p>
							</div>
						</div>
					))}
				</div>
			)}

			{/* Add comment input */}
			<div className='flex items-center space-x-2 mb-[10px]'>
				<input
					type='text'
					value={commentText}
					onChange={e => setCommentText(e.target.value)}
					placeholder='Добавьте комментарий...'
					className='flex-1 bg-gray-100 px-3 py-2 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-500'
				/>
				<button
					className='text-blue-500 font-semibold text-sm'
					onClick={() => {
						// setCommentOpenAll(true)
						addComment({ comment: commentText, postId: post.postId })
						setCommentText('')
					}}
				>
					Отправить
				</button>
			</div>
		</div>
	)
}

export default PostCardHomePage

"use client"

import { useEffect, useState, useRef } from "react"
import { Modal, Box, IconButton, Typography, TextField, Button } from "@mui/material"
import { X, Heart, MessageCircle, Volume2, VolumeX } from "lucide-react"
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import "swiper/css"
import usePostStore from '@/store/pages/home/home'

const Reels = ({ open, onClose, posts, startIndex }) => {
	const [currentIndex, setCurrentIndex] = useState(startIndex)
	const [comment, setComment] = useState("")
	const [muted, setMuted] = useState(true)
	const [isPlaying, setIsPlaying] = useState({})
	const [showPlayIcon, setShowPlayIcon] = useState({})
	const [animating, setAnimating] = useState(false) // 👈 можно оставить для анимации
	const [isFollowing, setIsFollowing] = useState(false)

	const videoRefs = useRef([])
	const currentPost = posts?.[currentIndex]

	const { toggleLike, toggleFavorite, addComment } = usePostStore()

	useEffect(() => {
		setCurrentIndex(startIndex)
	}, [startIndex])

	const togglePlay = (idx) => {
		const video = videoRefs.current[idx]
		if (!video) return

		if (video.paused) {
			video.play().catch(() => { })
			setIsPlaying(prev => ({ ...prev, [idx]: true }))
		} else {
			video.pause()
			setIsPlaying(prev => ({ ...prev, [idx]: false }))
		}

		setShowPlayIcon(prev => ({ ...prev, [idx]: true }))
		setTimeout(() => {
			setShowPlayIcon(prev => ({ ...prev, [idx]: false }))
		}, 800)
	}

	const toggleMuteAll = () => {
		setMuted(prev => !prev)
		videoRefs.current.forEach(video => {
			if (video) video.muted = !muted
		})
	}

	// 👇 ЗАМЕНИЛ — теперь используем store
	const handleLike = () => {
		if (!currentPost) return
		setAnimating(true)
		toggleLike(currentPost.postId) // 👈 ВЫЗОВ ИЗ STORE
		setTimeout(() => setAnimating(false), 300)
	}

	// 👇 ЗАМЕНИЛ — теперь используем store
	const handleComment = () => {
		if (!comment.trim() || !currentPost) return
		addComment({ comment, postId: currentPost.postId }) // 👈 ВЫЗОВ ИЗ STORE
		setComment("")
	}

	// 👇 Добавил функцию сохранения (если нужно)
	const handleSave = () => {
		if (!currentPost) return
		toggleFavorite(currentPost.postId) // 👈 ВЫЗОВ ИЗ STORE
	}

	const formatDate = (dateStr) => {
		const d = new Date(dateStr)
		return d.toLocaleDateString("ru-RU", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		})
	}

	const handleNext = () => {
		if (currentIndex < posts?.length - 1) setCurrentIndex(currentIndex + 1)
	}

	const handlePrev = () => {
		if (currentIndex > 0) setCurrentIndex(currentIndex - 1)
	}

	return (
		<Modal open={open} onClose={onClose}>
			<Box className="flex items-center justify-center h-screen w-screen bg-black/50">
				<div className="relative w-[400px] h-[700px] bg-black flex items-center justify-center">
					{currentPost ? (
						currentPost?.images?.length ? (
							<Swiper
								modules={[Navigation, Pagination]}
								navigation
								pagination={{ clickable: true }}
								spaceBetween={10}
								slidesPerView={1}
								className="h-[700px] w-full"
							>
								{currentPost.images.map((i, idx) => (
									<SwiperSlide className='w-full h-[700px]' key={idx}>
										{i.endsWith(".mp4") ? (
											<div className="w-full h-full relative">
												<video
													ref={el => videoRefs.current[idx] = el}
													src={"http://37.27.29.18:8003/images/" + i}
													className="w-full h-full object-cover rounded-xl"
													loop
													playsInline
													muted={muted}
													onClick={() => togglePlay(idx)}
												/>
												<button
													onClick={(e) => {
														e.stopPropagation()
														toggleMuteAll()
													}}
													className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white"
												>
													{muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
												</button>

												{showPlayIcon[idx] && (
													<div className="absolute inset-0 flex items-center justify-center bg-black/40">
														<div className="animate-playIcon w-[50px] h-[50px] rounded-full flex items-center justify-center bg-black/40 text-white">
															<svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20">
																<path d="M5.888 22.5a3.46 3.46 0 0 1-1.721-.46l-.003-.002a3.451 3.451 0 0 1-1.72-2.982V4.943a3.445 3.445 0 0 1 5.163-2.987l12.226 7.059a3.444 3.444 0 0 1-.001 5.967l-12.22 7.056a3.462 3.462 0 0 1-1.724.462Z" />
															</svg>
															<style jsx>{`
                                @keyframes playIconAnim {
                                  0% { transform: scale(0.2); opacity: 0; }
                                  50% { transform: scale(1.2); opacity: 1; }
                                  100% { transform: scale(1); opacity: 1; }
                                }
                                .animate-playIcon {
                                  animation: playIconAnim 0.5s ease-out forwards;
                                }
                              `}</style>
														</div>
													</div>
												)}
											</div>
										) : (
											<div className="w-full h-full relative rounded overflow-hidden">
												<Image
													src={"http://37.27.29.18:8003/images/" + i}
													alt={`image-${idx}`}
													fill
													className="object-contain"
												/>
											</div>
										)}
									</SwiperSlide>
								))}
							</Swiper>
						) : (
							<Typography color="white">Нет медиа</Typography>
						)
					) : (
						<Typography color="white">Нет поста</Typography>
					)}

					{currentIndex > 0 && (
						<button
							onClick={handlePrev}
							className="absolute left-2 top-1/2 -translate-y-1/2 z-30 text-white"
						>
							⬅
						</button>
					)}
					{currentIndex < posts?.length - 1 && (
						<button
							onClick={handleNext}
							className="absolute right-2 top-1/2 -translate-y-1/2 z-30 text-white"
						>
							➡
						</button>
					)}
				</div>

				<div className="w-[300px] h-[700px] relative bg-black text-white p-4 flex flex-col justify-between">
					<IconButton
						onClick={onClose}
						className="bg-black/50 z-30 text-white"
					>
						<X className='text-white ml-auto' />
					</IconButton>

					<div className="space-y-2">
						<Typography variant="h6">{currentPost?.userName || "User"}</Typography>
						<Typography variant="body2" className="opacity-70">
							{currentPost?.title || "Без названия"}
						</Typography>
						<Typography variant="body2">{currentPost?.content || "Без описания"}</Typography>
						<Typography variant="caption" className="opacity-50">
							{currentPost?.datePublished && formatDate(currentPost?.datePublished)}
						</Typography>
					</div>

					{/* 👇 Используем store для лайка */}
					<div className="flex gap-4 items-center">
						<IconButton onClick={handleLike} className="text-white">
							{currentPost?.postLike ? (
								<Heart className='text-red-500' />
							) : (
								<Heart className={`text-white ${animating ? 'animate-like' : ''}`} />
							)}
						</IconButton>
						<Typography>{currentPost?.postLikeCount || 0}</Typography>
						<IconButton className="text-white">
							<MessageCircle className='text-white' />
						</IconButton>
						<Typography>{currentPost?.commentCount || 0}</Typography>
						{/* 👇 Кнопка сохранения */}
						<IconButton onClick={handleSave} className="text-white">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill={currentPost?.postFavorite ? "white" : "none"}
								stroke="white"
								viewBox="0 0 24 24"
								className="w-6 h-6"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M5 5a2 2 0 012-2h10a2 2 0 012 2v14l-5-2.5L5 19V5z"
								/>
							</svg>
						</IconButton>
					</div>

					<style jsx>{`
            @keyframes likePulse {
              0% { transform: scale(1); }
              50% { transform: scale(1.3); }
              100% { transform: scale(1); }
            }
            .animate-like {
              animation: likePulse 300ms ease forwards;
            }
          `}</style>

					<div className="flex-1 overflow-y-auto my-2 space-y-2">
						{currentPost?.comments?.length ? (
							currentPost?.comments.map((c) => (
								<div key={c.postCommentId} className="text-sm">
									<b>{c.userName}: </b>
									<span>{c.comment}</span>
								</div>
							))
						) : (
							<Typography variant="body2" className="opacity-60">
								Комментариев пока нет
							</Typography>
						)}
					</div>

					<div className="flex gap-2">
						<TextField
							value={comment}
							onChange={(e) => setComment(e.target.value)}
							placeholder="Комментарий..."
							fullWidth
							variant="outlined"
							size="small"
							InputProps={{
								style: { color: "white" },
							}}
						/>
						<Button onClick={handleComment} variant="contained" color="primary">
							Отпр.
						</Button>
					</div>

					<Button
						onClick={() => setIsFollowing(!isFollowing)}
						variant="outlined"
						className="mt-4 text-white border-white"
					>
						{isFollowing ? "Вы подписаны" : "Подписаться"}
					</Button>
				</div>
			</Box>
		</Modal>
	)
}

export default Reels
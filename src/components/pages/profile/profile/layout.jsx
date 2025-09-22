'use client'

import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import { useGet_Storyes, useMy_Profile, useProfiles } from '@/store/pages/profile/profile/store-profile'
import CloseIcon from '@mui/icons-material/Close'
import { Box, IconButton, Modal, Skeleton, Tooltip, Typography } from '@mui/material'
import { Bookmark, Camera, Menu } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import StoriesViewer from '../../home/storiesView'
import UserStoriesSlider from '../../home/storyHeaderAll'

function ProfileTabs() {
	const pathname = usePathname()
	const isActive = (path) => pathname === path

	const check = () =>
		pathname === '/profile/posts' ||
		pathname === '/profile' ||
		pathname === '/profile/saved'

	return (
		<>
			{check() && (
				<div className="flex flex-row justify-center items-start gap-5 w-full h-12 border-t border-gray-200">
					{[
						{
							label: 'Posts',
							icon: <Camera size={20} />,
							path:
								pathname.split('/').filter(i => i !== 'posts' && i !== 'saved')
									.length === 2
									? '/profile/posts'
									: pathname.split('/').slice(0, 3).join('/') + '/posts',
						},
						{
							label: 'Saved',
							icon: <Bookmark size={20} />,
							path:
								pathname.split('/').filter(i => i !== 'saved' && i !== 'posts')
									.length === 2
									? '/profile/saved'
									: pathname.split('/').slice(0, 3).join('/') + '/saved',
						},
					].map(tab => (
						<Link
							key={tab.path}
							href={tab.path}
							className={`flex flex-col justify-center items-center relative h-12 ${isActive(tab.path) ? 'text-blue-600' : 'text-gray-500'
								}`}
						>
							{isActive(tab.path) && (
								<div className="w-[calc(100%+20px)] h-[0.5px] absolute -top-[0.5px] bg-blue-600"></div>
							)}
							<div className="flex flex-row items-center gap-2">
								<span>{tab.icon}</span>
								<span className="font-medium text-base leading-6">{tab.label}</span>
							</div>
						</Link>
					))}
				</div>
			)}
		</>
	)
}

export default function ClientProfile({ children }) {
	const { data, getMyProfile, getUserProfile, getMyProfileLoading, getUserProfileLoading } = useProfiles()
	const { subscribers, subscribtions, followUserLoading, dontFollowUserLoading, getSubscribers: GetSubscribers, dontFollowUser, followUser, MYsubscribtions, getMySubscribtions, getSubscribtions, updateSubscriptionState, getSubscribersLoading, getSubscribtionsLoading } = useMy_Profile()
	const { stories, get_storyes, get_other_storyes, getStoryesLoading, getOtherStoryesLoading } = useGet_Storyes()
	const [closeShowStories, setCloseShowStories] = useState(false)
	const [storiesId, setToId] = useState()
	const [openSubscribers, setOpenSubscribers] = useState(false)
	const [openSubscribtions, setOpenSubscribtions] = useState(false)
	const [MyStoriesOpen, setMyStoriesOpen] = useState(false)
	const pathname = usePathname()
	const { 'profile-by-id': id } = useParams()
	const check = () => {
		return pathname === '/profile/posts' ||
			pathname === '/profile' ||
			pathname === '/profile/saved'
	}

	const Update = () => {
		getMySubscribtions()
		GetSubscribers(pathname, id)
		getSubscribtions(pathname, id)
		if (check()) {
			getMyProfile()
			get_storyes()
		} else {
			getUserProfile(id)
			get_other_storyes(id)
		}
	}

	const follow = async (id) => {
		const currentlyFollowed = MYsubscribtions?.some(s => s?.userShortInfo?.userId === id)
		try {
			if (currentlyFollowed) {
				updateSubscriptionState(id, false)
				await dontFollowUser(id)
				Update()
			} else {
				updateSubscriptionState(id, true)
				await followUser(id)
				Update()
			}
		} catch (err) {
			updateSubscriptionState(id, currentlyFollowed)
			console.error("Ошибка при переключении подписки:", err)
		}
	}

	useEffect(() => {
		Update()
	}, [pathname])

	useEffect(() => {
		if (!localStorage.getItem('access_token')) {
			window.location.href = '/login'
		}
	}, [])
	const profileLoading = getMyProfileLoading || getUserProfileLoading
	const storiesLoading = getStoryesLoading || getOtherStoryesLoading

	return (
		<div className="relative w-full mx-auto overflow-hidden text-sm leading-5">
			<div className="w-full h-full px-[10%] flex flex-col items-center gap-10 pt-16 pb-10">

				{profileLoading && !data ? (
					<div className="flex flex-row items-center gap-6 w-full h-[160px]">
						<Skeleton variant="circular" width={160} height={160} />
						<div className="flex flex-col gap-4 w-[436px]">
							<Skeleton variant="text" width={200} height={40} />
							<Skeleton variant="text" width={250} height={28} />
							<Skeleton variant="text" width={180} height={28} />
						</div>
					</div>
				) : (
					<div className="flex flex-row items-center gap-6 w-full h-[160px]">
						<div onClick={() => ((stories && stories[0]?.stories) || (stories?.stories?.length > 0)) && setMyStoriesOpen(true)} className={`${((stories && stories[0]?.stories) || (stories?.stories?.length > 0)) && "p-1 cursor-pointer bg-gradient-to-tr"} from-purple-500 via-pink-500 to-blue-500 rounded-full`}>
							<div className={`rounded-full relative size-[160px] border-white object-cover ${((stories && stories[0]?.stories) || (stories?.stories?.length > 0)) ? 'border-4' : ''}`}>
								<Image
									src={
										data?.image
											? 'http://37.27.29.18:8003/images/' + data?.image
											: Profile
									}
									alt=""
									fill
									className='object-cover rounded-full'
								/>
							</div>
						</div>
						{MyStoriesOpen && stories && (
							<StoriesViewer
								data={check() ? [stories[0]] : [stories]}
								onClose={() => setMyStoriesOpen(false)}
								id={1}
							/>
						)}
						<div className="flex flex-col items-start gap-5 w-[436px] h-[132px]">
							<div className="flex flex-row items-center justify-between w-full h-[40px]">
								<h2 className="font-bold text-xl leading-7 text-gray-900">
									{data?.userName}
								</h2>
							</div>
							<div className="flex flex-row items-start gap-5 w-[269px] h-5">
								<div className="flex flex-row items-center gap-0.5 cursor-pointer">
									<span className="font-semibold text-sm leading-5 text-gray-900">{data?.postCount}</span>
									<span className="text-sm text-gray-600">posts</span>
								</div>
								<div className="flex flex-row items-center gap-0.5 cursor-pointer" onClick={() => setOpenSubscribers(true)}>
									<span className="font-semibold text-sm leading-5 text-gray-900">{data?.subscribersCount}</span>
									<span className="text-sm text-gray-600">followers</span>
								</div>
								<div className="flex flex-row items-center gap-0.5 cursor-pointer" onClick={() => setOpenSubscribtions(true)}>
									<span className="font-semibold text-sm leading-5 text-gray-900">{data?.subscriptionsCount}</span>
									<span className="text-sm text-gray-600">following</span>
								</div>
							</div>
						</div>

						<div className='ml-auto mb-auto mt-10'>
							{check() ?
								<div className='flex gap-3'>
									<Tooltip title={
										<div className='flex w-[150px] bg-white text-lg flex-col gap-2'>
											<button className='text-red-500 py-3 text-start px-5'>Log out</button>
										</div>} placement="bottom">
										<Menu />
									</Tooltip>
								</div> :
								MYsubscribtions?.some(s => s?.userShortInfo?.userId === id) ?
									<button onClick={() => follow(id)} className='py-3 px-8 rounded-lg text-lg font-semibold bg-blue-50 text-blue-300 hover:bg-blue-100'>Following</button>
									:
									<button onClick={() => follow(id)} className='py-3 px-8 rounded-lg text-lg font-semibold bg-blue-50 text-blue-500 hover:bg-blue-100'>Follow</button>}
						</div>
					</div>
				)}

				{storiesLoading && !stories ? (
					<div className="flex flex-row gap-4 w-full">
						{Array.from({ length: 5 }).map((_, i) => (
							<div key={i} className="flex flex-col items-center gap-2">
								<Skeleton variant="circular" width={64} height={64} />
								<Skeleton variant="text" width={40} height={20} />
							</div>
						))}
					</div>
				) : stories?.length > 0 &&
				<UserStoriesSlider
					users={stories}
					onOpen={() => setCloseShowStories(true)}
					giveId={setToId}
				/>
				}

				{closeShowStories && (
					<StoriesViewer
						data={stories}
						onClose={() => setCloseShowStories(false)}
						id={storiesId}
					/>
				)}

				<ProfileTabs />

				<div className="w-full">{children}</div>
			</div>

			<Modal open={openSubscribers} onClose={() => setOpenSubscribers(false)}>
				<Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 2 }}>
					<Box className="flex justify-between items-center mb-2">
						<Typography variant="h6">Followers</Typography>
						<IconButton onClick={() => setOpenSubscribers(false)}>
							<CloseIcon />
						</IconButton>
					</Box>
					{getSubscribersLoading && !subscribers ? (
						<Typography>Loading...</Typography>
					) : subscribers?.length ? (
						subscribers?.map(({ userShortInfo: u }) => {
							const handleToggleFollow = async () => {
								const currentlyFollowed = MYsubscribtions?.some(s => s?.userShortInfo?.userId === u?.userId)

								try {
									if (currentlyFollowed) {
										updateSubscriptionState(u?.userId, false)
										await dontFollowUser(u?.userId)
										Update()
									} else {
										updateSubscriptionState(u?.userId, true)
										await followUser(u?.userId)
										Update()
									}
								} catch (err) {
									// Откатываем локальное состояние
									updateSubscriptionState(u?.userId, currentlyFollowed)
									console.error("Ошибка при переключении подписки:", err)
								}
							}

							return (
								<Box key={u?.userId} className="flex items-center justify-between mb-2">
									<div className="flex items-center gap-2">
										{u?.userPhoto ? <div className='w-10 h-10 relative'>											<Image
												src={u?.userPhoto ? `http://37.27.29.18:8003/images/${u?.userPhoto}` : Profile}
												alt=""
												fill
												className="rounded-full object-cover"
											/>
										</div> : <div className='w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 text-white'>{u?.userName?.charAt(0).toUpperCase()}</div>}
										<Typography>{u?.userName}</Typography>
									</div>
									<button
										onClick={handleToggleFollow}
										disabled={
											followUserLoading[u?.userId] || dontFollowUserLoading[u?.userId]
										}
										className={`px-3 py-1 rounded-lg text-sm font-medium ${!MYsubscribtions?.some(s => s?.userShortInfo?.userId === u?.userId)
											? "bg-blue-500 text-white"
											: "bg-gray-200 text-gray-700"
											}`}
									>
										{MYsubscribtions?.some(s => s?.userShortInfo?.userId === u?.userId)
											? "Following"
											: "Follow"}
									</button>
								</Box>
							)
						})
					) : (
						<Typography>No followers</Typography>
					)
					}
				</Box >
			</Modal >
			<Modal open={openSubscribtions} onClose={() => setOpenSubscribtions(false)}>
				<Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 2 }}>
					<Box className="flex justify-between items-center mb-2">
						<Typography variant="h6">Following</Typography>
						<IconButton onClick={() => setOpenSubscribtions(false)}>
							<CloseIcon />
						</IconButton>
					</Box>
					{getSubscribtionsLoading && !subscribtions ? (
						<Typography>Loading...</Typography>
					) : subscribtions?.length ? (
						subscribtions?.map(({ userShortInfo: u }) => {
							const handleToggleFollow = async () => {
								const currentlyFollowed = MYsubscribtions?.some(s => s?.userShortInfo?.userId === u?.userId)

								try {
									if (currentlyFollowed) {
										updateSubscriptionState(u?.userId, false)
										await dontFollowUser(u?.userId)
										Update()
									} else {
										updateSubscriptionState(u?.userId, true)
										await followUser(u?.userId)
										Update()
									}
								} catch (err) {
									updateSubscriptionState(u?.userId, currentlyFollowed)
									console.error("Ошибка при переключении подписки:", err)
								}
							}

							return (
								<Box key={u?.userId} className="flex items-center justify-between mb-2">
									<div className="flex items-center gap-2">
										{u?.userPhoto ? <div className='w-10 h-10 relative'>
											<Image
												src={u?.userPhoto ? `http://37.27.29.18:8003/images/${u?.userPhoto}` : Profile}
												alt=""
												fill
												className="rounded-full object-cover"
											/>
										</div> : <div className='w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 text-white'>{u?.userName?.charAt(0).toUpperCase()}</div>}
										<Typography>{u?.userName}</Typography>
									</div>
									<button
										onClick={handleToggleFollow}
										disabled={
											followUserLoading[u?.userId] || dontFollowUserLoading[u?.userId]
										}
										className={`px-3 py-1 rounded-lg text-sm font-medium ${!MYsubscribtions?.some(s => s?.userShortInfo?.userId === u?.userId)
											? "bg-blue-500 text-white"
											: "bg-gray-200 text-gray-700"
											}`}
									>
										{MYsubscribtions?.some(s => s?.userShortInfo?.userId === u?.userId)
											? "Following"
											: "Follow"}
									</button>
								</Box>
							)
						})
					) : (
						<Typography>No following</Typography>
					)}
				</Box>
			</Modal>
		</div >
	)
}

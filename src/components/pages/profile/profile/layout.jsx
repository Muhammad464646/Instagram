'use client'

import { Skeleton, Modal, Box, Typography, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { Camera, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import Image from 'next/image'
import { useGet_Storyes, useMy_Profile, useProfiles } from '@/store/pages/profile/profile/store-profile'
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
	const { subscribers, subscribtions, getSubscribers: GetSubscribers, dontFollowUser, followUser, getSubscribtions, updateSubscriptionState, getSubscribersLoading, getSubscribtionsLoading } = useMy_Profile()
	const { stories, get_storyes, get_other_storyes, getStoryesLoading, getOtherStoryesLoading } = useGet_Storyes()

	const [closeShowStories, setCloseShowStories] = useState(false)
	const [storiesId, setToId] = useState()
	const [openSubscribers, setOpenSubscribers] = useState(false)
	const [openSubscribtions, setOpenSubscribtions] = useState(false)
	const pathname = usePathname()
	const { 'profile-by-id': id } = useParams()

	const check = () =>
		pathname === '/profile/posts' ||
		pathname === '/profile' ||
		pathname === '/profile/saved'

	useEffect(() => {
		GetSubscribers(pathname, id)
		getSubscribtions(pathname, id)
		if (check()) {
			getMyProfile()
			get_storyes()
		} else {
			getUserProfile(id)
			get_other_storyes(id)
		}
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
						<div className='p-1 bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500 rounded-full'>
							<Image
								src={
									data?.image
										? 'http://37.27.29.18:8003/images/' + data?.image
										: Profile
								}
								alt=""
								className="rounded-full border-white object-cover border-3"
								width={160}
								height={160}
							/>
						</div>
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
							{check() ? <></> : <button className='py-3 px-8 rounded-lg text-lg font-semibold bg-blue-50 text-blue-500 hover:bg-blue-100'>Follow</button>}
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
					{getSubscribersLoading ? (
						<Typography>Loading...</Typography>
					) : subscribers?.length ? (
						subscribers.map(({ userShortInfo: u }) => {
							const isFollowed = () => subscribtions?.some(s => s.userId === u.userId)

							const handleToggleFollow = async () => {
								try {
									if (isFollowed()) {
										await dontFollowUser(u.userId)
										updateSubscriptionState(u.userId, false)
									} else {
										await followUser(u.userId)
										updateSubscriptionState(u.userId, true)
									}
								} catch (err) {
									console.error("Ошибка follow/unfollow", err)
								}
							}

							return (
								<Box key={u.userId} className="flex items-center justify-between mb-2">
									<div className="flex items-center gap-2">
										<div className="size-[40px] relative">
											<Image
												src={u.userPhoto ? `http://37.27.29.18:8003/images/${u.userPhoto}` : Profile}
												alt=""
												fill
												className="rounded-full object-cover"
											/>
										</div>
										<Typography>{u.userName}</Typography>
									</div>
									<button
										onClick={handleToggleFollow}
										className={`px-3 py-1 rounded-lg text-sm font-medium ${isFollowed() ? "bg-gray-200 text-gray-700" : "bg-blue-500 text-white"
											}`}
									>
										{isFollowed() ? "Following" : "Follow"}
									</button>
								</Box>
							)
						})
					) : (
						<Typography>No followers</Typography>
					)
					}
				</Box>
			</Modal>

			<Modal open={openSubscribtions} onClose={() => setOpenSubscribtions(false)}>
				<Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 2 }}>
					<Box className="flex justify-between items-center mb-2">
						<Typography variant="h6">Following</Typography>
						<IconButton onClick={() => setOpenSubscribtions(false)}>
							<CloseIcon />
						</IconButton>
					</Box>
					{getSubscribtionsLoading ? (
						<Typography>Loading...</Typography>
					) : subscribtions?.length ? (
						subscribtions.map(u => {
							const isFollowed = () => subscribtions?.some(s => s.userId === u.userId)
							isFollowed()
							const handleToggleFollow = async () => {
								try {
									if (isFollowed()) {
										await dontFollowUser(u.userId)
										updateSubscriptionState(u.userId, false)
									} else {
										await followUser(u.userId)
										updateSubscriptionState(u.userId, true)
									}
								} catch (err) {
									console.error("Ошибка follow/unfollow", err)
								}
							}

							return (
								<Box key={u.userId} className="flex items-center justify-between mb-2">
									<div className="flex items-center gap-2">
										<Image
											src={u.userPhoto ? `http://37.27.29.18:8003/images/${u.userPhoto}` : Profile}
											alt=""
											width={40}
											height={40}
											className="rounded-full object-cover"
										/>
										<Typography>{u.userName}</Typography>
									</div>
									<button
										onClick={handleToggleFollow}
										className={`px-3 py-1 rounded-lg text-sm font-medium ${isFollowed() ? "bg-gray-200 text-gray-700" : "bg-blue-500 text-white"
											}`}
									>
										{isFollowed() ? "Following" : "Follow"}
									</button>
								</Box>
							)
						})
					) : (
						<Typography>No following</Typography>
					)}
				</Box>
			</Modal>
		</div>
	)
}

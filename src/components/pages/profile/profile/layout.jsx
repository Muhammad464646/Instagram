'use client'

import { Menu } from 'lucide-react'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'
import { Camera, Bookmark } from 'lucide-react'
import { useEffect, useState } from 'react'
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import Image from 'next/image'
import { useGet_Storyes, useMy_Profile, useProfiles } from '@/store/pages/profile/profile/store-profile'
import { Tooltip } from '@mui/material'


function ProfileTabs() {
	const pathname = usePathname()
	const isActive = (path) => pathname === path
	const check = () => { return pathname === "/profile/posts" || pathname === "/profile" || pathname === "/profile/saved" }
	return (
		<>{check() && <div className="flex flex-row justify-center items-start gap-5 w-full h-12 border-t border-gray-200">
			{[
				{
					label: 'Posts',
					icon: <Camera size={20} />,
					path: pathname.split("/").filter(i => i !== "posts" && i !== "saved").length === 2 ? '/profile/posts'
						: pathname.split("/").slice(0, 3).join("/") + '/posts'
				},
				{
					label: 'Saved',
					icon: <Bookmark size={20} />,
					path: pathname.split("/").filter(i => i !== "saved" && i !== "posts").length === 2 ? '/profile/saved'
						: pathname.split("/").slice(0, 3).join("/") + '/saved'
				},
			].map((tab) => (
				<Link
					key={tab.path}
					href={tab.path}
					className={`flex flex-col justify-center items-center relative h-12 ${isActive(tab.path) ? 'text-blue-600' : 'text-gray-500'
						}`}
				>
					{isActive(tab.path) && <div className="w-[calc(100%+20px)] h-[0.5px] absolute -top-[0.5px] bg-blue-600"></div>}
					<div className="flex flex-row items-center gap-2">
						<span>{tab.icon}</span>
						<span className="font-medium text-base leading-6">{tab.label}</span>
					</div>
				</Link>
			))}
		</div>}</>
	)
}

export default function ClientProfile({ children }) {
	const { data, getMyProfile, getUserProfile } = useProfiles()
	const { subscribers: data2, getSubscribers: GetSubscribers } = useMy_Profile()
	const { stories, get_storyes, get_other_storyes } = useGet_Storyes()
	const pathname = usePathname()
	const { "profile-by-id": id } = useParams()
	const [open, setOpen] = useState(false)
	const check = () => { return pathname === "/profile/posts" || pathname === "/profile" || pathname === "/profile/saved" }

	useEffect(() => {
		GetSubscribers(pathname, id)
		const ch = check()
		if (ch) {
			getMyProfile()
			get_storyes()
		}
		else {
			getUserProfile(id)
			get_other_storyes(id)
		}
	}, [pathname])

	useEffect(() => {
		if (!localStorage.getItem("access_token")) {
			window.location.href = "/login"
		}
	}, [])

	return (
		<div className="relative w-full mx-auto overflow-hidden text-sm leading-5">
			<div className="w-full h-full px-[10%] flex flex-col items-center gap-10 pt-16 pb-10">
				<div className="flex flex-row items-center gap-6 w-full h-[160px]">
					<Image src={data?.image ? "http://37.27.29.18:8003/images/" + data?.image : Profile} alt='' className='rounded-full object-cover border' width={160} height={160} />
					<div className="flex flex-col items-start gap-5 w-[436px] h-[132px]">
						<div className="flex flex-row items-center justify-between w-full h-[40px]">
							<h2 className="font-bold text-xl leading-7 text-gray-900">{data?.userName}</h2>
							{check() ? <div className="flex items-center gap-2">
								<button className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-900 font-medium text-sm leading-5">
									Edit profile
								</button>
								<button className="p-2">
									<Tooltip
										open={open}
										onClick={() => window.innerWidth < 1024 && setOpen(true)}
										onClose={() => setOpen(false)}
										onMouseEnter={() => window.innerWidth >= 1024 && setOpen(true)}
										className='relative'
										title={
											<div className='w-52 absolute text-black shadow-[0px_0px_15px_4px_lightgray] rounded-lg p-3 items-start -translate-x-1/2 lg:-translate-y-2 -translate-y-2 bg-white text-lg flex flex-col'>
												<button onClick={() => { localStorage.removeItem("access_token"), window.location.href = "/" }} className='px-3 py-2 text-start text-red-500 active:bg-gray-100 w-full rounded-lg'>Log out</button>
												<button className='px-3 py-2 text-start active:bg-gray-100 w-full rounded-lg'>Cancel</button>
											</div>
										}
									>
										<Menu />
									</Tooltip>
								</button>
							</div> : <button className='text-blue-500 text-2lg bg-blue-50 p-3 rounded-lg hover:bg-blue-100'>+ Подписаться</button>}
						</div>

						<div className="flex flex-row items-start gap-5 w-[269px] h-5">
							{[
								{ value: data?.postCount, label: 'posts' },
								{ value: data?.subscribersCount, label: 'followers' },
								{ value: data?.subscriptionsCount, label: 'following' },
							].map((stat, idx) => (
								<div key={idx} className="flex flex-row items-center gap-0.5">
									<span className="font-semibold text-sm leading-5 text-gray-900">{stat.value}</span>
									<span className="font-normal text-sm leading-5 text-gray-500">{stat.label}</span>
								</div>
							))}
						</div>

						<h1 className="font-bold text-xl leading-7 text-gray-900">{data?.firstName} {data?.lastName}</h1>
					</div>
				</div>

				{check() && <div style={{ scrollbarWidth: "none" }} className="flex flex-row items-start gap-1 w-full h-[82px] overflow-x-auto overflow-y-hidden pb-2">
					<div className="flex flex-col items-center gap-1 w-[90px] h-[82px] flex-shrink-0">
						<div className="w-[66px] h-[66px] rounded-full bg-gray-100 flex items-center justify-center relative">
							<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
								<line x1="12" y1="5" x2="12" y2="19" />
								<line x1="5" y1="12" x2="19" y2="12" />
							</svg>
						</div>
						<span className="w-[74px] h-4 text-xs leading-4 text-center text-gray-900 tracking-tight">
							New
						</span>
					</div>

					{stories && stories?.map((i, idx) => {
						console.log(i)
						return (
							<div key={idx} className="flex flex-col items-center gap-1 w-[80px] h-[82px] flex-shrink-0">
								<div className="relative w-[68px] h-[68px] rounded-full">
									<Image src={i.userImage ? `http://37.27.29.18:8003/images/${i.userImage}` : Profile} width={66} height={66} className='rounded-full bg-white object-cover' alt="" />
								</div>

								<span className="w-[74px] h-4 text-xs truncate leading-4 text-center text-gray-900 lowercase tracking-tight">
									{i?.userName}
								</span>
							</div>
						)
					})}
				</div>}

				<ProfileTabs />

				<div className="w-full flex-1">
					{children}
				</div>
			</div>
		</div>
	)
}
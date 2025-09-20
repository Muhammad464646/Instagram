"use client"
import { usePosts } from '@/store/pages/profile/profile/store-profile'
import axios from 'axios'
import { Heart, Play } from 'lucide-react'
import { useParams, usePathname } from 'next/navigation'
import React, { useState } from 'react'
import Reels from '../Modal'

export default function PostsPage() {
	const pathname = usePathname()
	const { "profile-by-id": id } = useParams()
	const { data, get_my_Posts, get_other_Posts } = usePosts()
	const [open, setOpen] = useState(false)
	const [click, setClick] = useState(false)
	const [start, setStart] = useState(0)


	React.useEffect(() => {
		if (pathname !== "/profile/posts" && pathname !== "/profile" && pathname !== "/profile/saved" && pathname !== "/profile/tagged") {
			get_other_Posts(id)
		}
		else {
			get_my_Posts()
		}
	}, [])

	return (
		<div className="flex flex-col items-center gap-3 w-full h-full">
			<div className="flex justify-between items-center gap-2 w-full h-10">
				{pathname === "/profile/posts" || pathname === "/profile" ? <p className="text-xs leading-4 text-gray-500 truncate">Your posts</p>
					: <p className="font-semibold text-lg leading-6 text-gray-900 truncate">Posts of user</p>}
				<p className="text-xs leading-4 text-gray-500 truncate">{data?.length} posts</p>
			</div>
			<div className="grid grid-cols-3 gap-3 w-full h-fit">
				{data?.reverse().map((i, idx) => (
					<>{i?.images[0]?.endsWith(".mp4") ? (<div className='relative w-fit aspect-square'>
						<video
							key={idx}
							onClick={() => { setStart(idx), setClick(!click), setOpen(true) }}
							src={"http://37.27.29.18:8003/images/" + i?.images[0]}
							className="w-full h-full rounded-lg object-cover bg-black"
							muted
							loop
						/>
						<p className='text-white flex gap-2 items-center absolute bottom-3 left-3'><Heart /> {i?.postLikeCount}</p>
						<p className='text-white flex gap-2 items-center absolute bottom-3 right-3'><Play /> {i?.postView}</p>
					</div>) :
						(<div
							onClick={() => { setStart(idx), setClick(!click), setOpen(true) }}
							key={idx}
							className="w-full aspect-square relative rounded-lg bg-gray-800"
							style={{
								backgroundImage: `url("http://37.27.29.18:8003/images/${i?.images[0]}")`,
								backgroundSize: 'cover',
								backgroundPosition: 'center',
							}}
						>
							<p className='text-white flex gap-2 items-center absolute bottom-3 left-3'><Heart /> {i?.postLikeCount}</p>
							<p className='text-white flex gap-2 items-center absolute bottom-3 right-3'><Play /> {i?.postView}</p>
						</div>)}</>
				))}
			</div>
			<Reels onClose={() => setOpen(false)} open={open} startIndex={start} posts={data} />
		</div >
	)
}
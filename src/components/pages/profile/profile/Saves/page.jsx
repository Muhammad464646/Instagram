"use client"
import { useFav } from '@/store/pages/profile/profile/store-profile'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import image78 from "@/components/pages/profile/profile/Saves/images/image 78.png"
import { Heart, Play } from 'lucide-react'
import Reels from '../Modal'
export default function SavedPage() {
	const { favourite, getFav, getFavLoading } = useFav()
	const [open, setOpen] = useState(false)
	const [start, setStart] = useState(0)

	useEffect(() => {
		getFav()
	}, [])



	if (getFavLoading) {
		return (<div className='flex justify-center items-center w-full h-full py-32'>
			<div className='animation-spin size-[100px] border-b-2 border-pink-500 rounded-full' />
		</div>)
	}

	return (
		<div className="flex flex-col items-center gap-5 w-full h-full">
			<div className="flex justify-between items-center gap-2 w-full h-10">
				<p className="text-xs leading-4 text-gray-500 truncate">Only you can see what you've saved</p>
				<button className="text-blue-600 truncate underline font-medium text-sm leading-5">
					+ New collection
				</button>
			</div>
			{favourite?.length > 0 ? <div className="grid grid-cols-3 gap-3 w-full">
				{favourite?.map((i, idx) => (
					<div
						onClick={()=>{setStart(idx), setOpen(true)}}
						key={idx}
						className="w-full aspect-square relative rounded-lg bg-gray-200"
						style={{
							backgroundImage: `url("http://37.27.29.18:8003/images/${i?.images[0]}")`,
							backgroundSize: 'cover',
							backgroundPosition: 'center',
						}}
					>
						<p className='text-white flex gap-2 items-center absolute bottom-3 left-3'><Heart /> {i?.postLikeCount}</p>
						<p className='text-white flex gap-2 items-center absolute bottom-3 right-3'><Play /> {i?.postView}</p>
					</div>
				))}
			</div> :
				<div className='flex items-center py-32 w-full flex-col'>
					<div className='relative w-[150px] h-[200px]'>
						<Image src={image78} fill className='object-cover' alt='empty'></Image>
					</div>
					<p>Your favourites is empty</p>
				</div>}
			<Reels open={open} posts={favourite} startIndex={start} onClose={() => setOpen(false)} />
		</div>
	)
}
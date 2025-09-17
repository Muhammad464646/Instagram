// components/ShareModal.jsx
'use client'

import usePostStore from '@/store/pages/home/home'
import { API_IMAGE } from '@/utils/config'
import { useEffect, useState } from 'react'

const ShareModal = () => {
	const [isOpen, setIsOpen] = useState(true)
	const [successModalOpen, setSuccessModalOpen] = useState(false)
	const { fetchUsers,users } = usePostStore()
	const filterUsers = users.filter(el=>el.avatar!="")
	const handleShareClick = () => {
		setSuccessModalOpen(true)
	}

	const closeModals = () => {
		setIsOpen(false)
		setSuccessModalOpen(false)
	}
	useEffect(()=>{
		fetchUsers(100)
	},[])

	return (
		<>
			{isOpen && (
				<div className='fixed inset-0 backdrop-blur-md bg-opacity-50 z-50 flex items-center justify-center p-4'>
					<div className='bg-white rounded-xl max-w-md w-full max-h-[70vh] overflow-hidden shadow-2xl'>
						{/* Header */}
						<div className='flex items-center justify-between p-4 border-b border-gray-200'>
							<button
								onClick={closeModals}
								className='text-gray-600 hover:text-gray-800 text-2xl'
							>
								×
							</button>
							<h2 className='font-semibold text-sm'>Поделиться</h2>
						</div>

						{/* Search Bar */}
						<div className='p-4'>
							<div className='relative'>
								<input
									type='text'
									placeholder='Поиск'
									className='w-full px-4 py-2 pl-10 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
								/>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
									className='w-5 h-5 absolute left-3 top-2.5 text-gray-500'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
									/>
								</svg>
							</div>
						</div>

						{/* Friends Grid */}
						<div className='px-4 pb-4 max-h-60 overflow-y-auto'>
							<div className='grid grid-cols-3 gap-4'>
								{filterUsers.map((friend, index) => (
									<div key={index} className='flex flex-col items-center'>
										<img
											src={API_IMAGE+"/"+friend.avatar}
											alt={friend.userName}
											className='w-14 h-14 rounded-full object-cover border-2 border-gray-200'
										/>
										<span className='text-xs mt-1 text-center'>
											{friend.userName}
										</span>
									</div>
								))}
							</div>
						</div>

						{/* Share Buttons */}
						<div className='flex flex-wrap justify-around p-4 border-t border-gray-200'>
							{[
								{ label: 'Копировать ссылку', icon: '🔗' },
								{ label: 'Facebook', icon: 'f' },
								{ label: 'WhatsApp', icon: '📱' },
								{ label: 'Threads', icon: '🧵' },
								{ label: 'X', icon: '𝕏' },
							].map((btn, index) => (
								<button
									key={index}
									onClick={handleShareClick}
									className='flex flex-col items-center p-2 text-xs text-gray-700 hover:text-blue-500 transition-colors'
								>
									<div className='w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm mb-1'>
										{btn.icon}
									</div>
									<span>{btn.label}</span>
								</button>
							))}
						</div>
					</div>
				</div>
			)}

			{/* Success Modal */}
			{successModalOpen && (
				<div className='fixed inset-0 backdrop-blur-md bg-opacity-50 z-50 flex items-center justify-center p-4'>
					<div className='bg-white rounded-xl max-w-sm w-full p-6 text-center shadow-2xl animate-fadeIn'>
						<div className='w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
								className='w-8 h-8 text-green-500'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M5 13l4 4L19 7'
								/>
							</svg>
						</div>
						<h3 className='text-lg font-semibold mb-2'>Успешно отправлено!</h3>
						<p className='text-gray-600 text-sm mb-6'>
							Ваш пост был успешно отправлен.
						</p>
						<button
							onClick={closeModals}
							className='w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors'
						>
							Закрыть
						</button>
					</div>
				</div>
			)}
		</>
	)
}

export default ShareModal

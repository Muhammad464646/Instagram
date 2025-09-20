'use client'
import Notification from '@/components/notification/Notification'
import { useState } from 'react'
import CreatePost from '../../createPost/createpost'

const InstagramHeader = () => {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className='flex items-center justify-between gap-4 py-3 px-4 border-b border-gray-200 bg-white dark:bg-black dark:border-gray-700 block md:hidden'>
      {/* Лого Instagram */}
      <svg
        aria-label='Instagram'
        className='x1lliihq x1n2onr6 x5n08af text-black  dark:invert'
        fill='currentColor'
        height='29'
        role='img'
        viewBox='32 4 113 32'
        width='103'
      >
        <title>Instagram</title>
        <path
          clipRule='evenodd'
          fillRule='evenodd'
          d='M37.82 4.11c-2.32.97-4.86 3.7-5.66 7.13-1.02 4.34 3.21 6.17 3.56 5.57.4-.7-.76-.94-1-3.2-.3-2.9 1.05-6.16 2.75-7.58.32-.27.3.1.3.78l-.06 14.46c0 3.1-.13 4.07-.36 5.04-.23.98-.6 1.64-.33 1.9.32.28 1.68-.4 2.46-1.5a8.13 8.13 0 0 0 1.33-4.58c.07-2.06.06-5.33.07-7.19 0-1.7.03-6.71-.03-9.72-.02-.74-2.07-1.51-3.03-1.1Zm82.13 14.48a9.42 9.42 0 0 1-.88 3.75c-.85 1.72-2.63 2.25-3.39-.22-.4-1.34-.43-3.59-.13-5.47.3-1.9 1.14-3.35 2.53-3.22 1.38.13 2.02 1.9 1.87 5.16Z'
        ></path>
      </svg>

      {/* Кнопки справа */}
      <div className='flex gap-[15px]'>
        <div className='w-13 h-13 rounded-md hover:bg-slate-100 dark:hover:bg-gray-700 flex items-center justify-center'>
          <img
            onClick={() => setDialogOpen(!dialogOpen)}
            className='w-5 h-5 dark:invert'
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz4WBP7u7x3v0-Q2i3vwJCf9Dy5cboTug8G6zarE5llNtdUo_7VKH4g7avn2vdCRbFwb8&usqp=CAU'
            alt='Create Post'
          />
        </div>

        {/* Кнопка уведомлений */}
        <Notification isMin={true} />
      </div>

      {/* Модальное окно создания поста */}
      <CreatePost open={dialogOpen} handleClose={() => setDialogOpen(false)} />
    </div>
  )
}

export default InstagramHeader

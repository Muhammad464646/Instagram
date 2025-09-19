import { API_IMAGE } from '@/utils/config'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import imageAddHistory from '../../../assets/img/pages/home/7898c04c-98ab-4907-abed-ddecea2a6a31_removalai_preview.png'
import AvatarUploader from './addHistoryComponent'
const UserStoriesSlider = ({ users, onOpen, giveId }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(6)
  const totalItems = users.length

  // Динамическое количество историй на экран
  const updateItemsPerPage = () => {
    if (window.innerWidth < 320) setItemsPerPage(3)
    else if (window.innerWidth < 1024) setItemsPerPage(5)
    else setItemsPerPage(6)
  }

  useEffect(() => {
    updateItemsPerPage()
    window.addEventListener('resize', updateItemsPerPage)
    return () => window.removeEventListener('resize', updateItemsPerPage)
  }, [])

  const handleNext = () => {
    if (currentIndex + itemsPerPage < totalItems) {
      setCurrentIndex(currentIndex + itemsPerPage)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - itemsPerPage)
    }
  }

  return (
    <div className="flex items-center justify-center gap-4 p-4 max-sm:p-0 bg-white rounded-xl relative  overflow-hidden w-full max-sm:w-full">
      {/* Кнопка Назад */}
      <button
        onClick={handlePrev}
        disabled={currentIndex === 0}
        className={`w-10 h-10 absolute left-0 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 text-xl shadow hover:bg-gray-200 z-30 transition ${
          currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : ''
        }`}
      >
        ←
      </button>

      {/* Контент */}
      <div className="overflow-hidden w-full">
        <div
          className="flex gap-4 transition-transform duration-300 ease-in-out pt-[10px]"
          style={{
            transform: `translateX(-${(currentIndex * 100) / itemsPerPage}%)`,
          }}
        >
           {/* <div
              
              onClick={() => {
                onOpen()
               
              }}
              className="flex flex-col items-center text-center min-w-[60px] max-w-[60px] cursor-pointer"
            >
              <div className="relative w-[60px] h-[60px] rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-md flex justify-center items-center">
                {true ? (
                <p className='text-white font-bold text-[40px]'>+</p>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-500 text-white font-bold text-lg rounded-full">
                    
                  </div>
                )}

              
              </div>
              
            </div> */}
            <AvatarUploader/>
          {users.map((user) => (
            <div
              key={user.userId}
              onClick={() => {
                onOpen()
                giveId(user.userId)
              }}
              className="flex flex-col items-center text-center min-w-[60px] max-w-[60px] cursor-pointer"
            >
              <div className="relative w-[60px] h-[60px] rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-md">
                {user.userImage ? (
                  <img
                    src={API_IMAGE + '/' + user.userImage}
                    alt={user.userName}
                    className="w-full h-full rounded-full object-cover bg-white p-[2px]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-500 text-white font-bold text-lg rounded-full">
                    {user.userName.charAt(0).toUpperCase()}
                  </div>
                )}

              
              </div>
              <p className="mt-2 text-xs text-gray-700 truncate w-full">
                {user.userName}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Кнопка Вперёд */}
      <button
        onClick={handleNext}
        disabled={currentIndex + itemsPerPage >= totalItems}
        className={`w-10 absolute right-0 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 text-xl shadow hover:bg-gray-200 transition ${
          currentIndex + itemsPerPage >= totalItems ? 'opacity-30 cursor-not-allowed' : ''
        }`}
      >
        →
      </button>
    </div>
  )
}

export default UserStoriesSlider

"use client"
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import {
  add,
  compas,
  compasActive,
  homeIcon,
  homeIconActive,
  message,
  messageActive,
  video,
  videoActive,
} from '@/assets/icon/layout/svg'
import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function BottomNavigation({ children }) {
  const pathname = usePathname()
  const [data, setData] = useState([])

  const GetProfil = async () => {
    try {
      const { data } = await axios.get("http://37.27.29.18:8003/UserProfile/get-my-profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`
        }
      })
      setData(data.data)
    } catch (error) {

    }
  }

  useEffect(() => {
    GetProfil()
  }, [])


  // Define reusable classes
  const iconClass = "flex items-center gap-4 rounded-[8px] h-[52px] relative px-0 m-[0] justify-center"
  const profileClass = "w-[25px] h-[25px] rounded-[50%] object-cover"

  // Map of pathnames to icons
  const icons = {
    '/': { active: homeIcon, inactive: homeIconActive },
    '/explore': { active: compas, inactive: compasActive },
    '/reels': { active: video, inactive: videoActive },
    '/chats': { active: message, inactive: messageActive },
    '/profile': { active: Profile, inactive: Profile }, // No icon state, just border logic
  }

  return (
    <div>
      {children}
      <section className="fixed w-[100%] z-[10] bottom-0">
        <div className="flex gap-[0.5rem] mt-4 align-bottom bg-white justify-evenly">
          {/* Home */}
          <Link className="block" href="/">
            <div className={iconClass}>
              {pathname === '/' ? icons['/'].active : icons['/'].inactive}
            </div>
          </Link>

          {/* Explore */}
          <Link href="/explore">
            <div className={iconClass}>
              {pathname === '/explore' ? icons['/explore'].active : icons['/explore'].inactive}
            </div>
          </Link>

          {/* Reels */}
          <Link href="/reels">
            <div className={iconClass}>
              {pathname === '/reels' ? icons['/reels'].active : icons['/reels'].inactive}
            </div>
          </Link>

          {/* Create Button */}
          <div className={iconClass}>
            {add}
          </div>

          {/* Chats */}
          <Link href="/chats">
            <div className={iconClass}>
              {pathname === '/chats' ? icons['/chats'].active : icons['/chats'].inactive}
            </div>
          </Link>

          {/* Profile */}
          {localStorage.getItem("access_token") ? <Link href="/profile">
            <div className={iconClass}>
              <Image
                className={`${pathname === '/profile' ? 'border-[2px] border-solid border-[black]' : ''} ${profileClass}`}
                src={data ? "http://37.27.29.18:8003/images/" + data?.image : Profile}
                width={25}
                height={25}
                alt="Profile"
              />
            </div>
          </Link> : <Link href="/login">
            <div className={iconClass}>
              <Image
                className={`${pathname === '/profile' ? 'border-[2px] border-solid border-[black]' : ''} ${profileClass}`}
                src={Profile}
                fill
                alt="Profile"
              />
            </div>
          </Link>}
        </div>
      </section>
    </div>
  )
}

'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import { Menu, MenuItem, Divider } from '@mui/material'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import CreatePost from '../../createPost/createpost'
import {
  homeIcon,
  homeIconActive,
  searchIcon,
  searchIconActive,
  compas,
  compasActive,
  video,
  videoActive,
  message,
  messageActive,
  like,
  likeActive,
  action,
  setting,
  threads,
} from '@/assets/icon/layout/svg'
import Notification from '@/components/notification/Notification'
import Language from '@/components/settings/lahguage'
import DarkMode from '@/components/settings/darkmode'

const NavLink = ({ href, icon, activeIcon, label, isActive }) => (
  <Link
    href={href}
    className={`flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 ${isActive(
      href
    )}`}
  >
    {isActive(href) ? activeIcon : icon}
    <p className='text-lg'>{label}</p>
  </Link>
)

export default function SideBar({ children }) {
  const pathname = usePathname()
  const [anchorEl, setAnchorEl] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const open = Boolean(anchorEl)
  const { t } = useTranslation()

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleDialogOpen = () => {
    setDialogOpen(true)
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
  }

  const isActive = path => (pathname === path ? 'font-bold' : 'font-normal')

  return (
    <div>
      <CreatePost open={dialogOpen} handleClose={handleDialogClose} />

      <section className='w-[320px] h-[100%] fixed border-r-2 border-gray-300'>
        <div className='sideBar h-full pb-[100px]'>
          <div className='m-auto pt-[20px] ml-[20px] flex pb-[10px] mt-[20px]'>
            {homeIcon}
          </div>

          <div className='flex flex-col justify-between h-full'>
            <div className='flex flex-col gap-2 mt-4'>
              <NavLink
                href='/'
                icon={homeIcon}
                activeIcon={homeIconActive}
                label={t('layout.home')}
                isActive={isActive}
              />
              <NavLink
                href='/search'
                icon={searchIcon}
                activeIcon={searchIconActive}
                label={t('layout.search')}
                isActive={isActive}
              />
              <NavLink
                href='/explore'
                icon={compas}
                activeIcon={compasActive}
                label={t('layout.explore')}
                isActive={isActive}
              />
              <NavLink
                href='/reels'
                icon={video}
                activeIcon={videoActive}
                label={t('layout.reels')}
                isActive={isActive}
              />
              <NavLink
                href='/chats'
                icon={message}
                activeIcon={messageActive}
                label={t('layout.message')}
                isActive={isActive}
              />
              <Notification isMin={false} />

              <button
                className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 cursor-pointer'
                onClick={handleDialogOpen}
              >
                {action}
                <p className='text-lg'>{t('layout.create')}</p>
              </button>


              <NavLink
                href='/profile'
                icon={
                  <Image
                    className={`${pathname === '/profile'
                        ? 'border-2 border-black rounded-full'
                        : ''
                      } h-10 w-10`}
                    src={Profile}
                    alt='Profile'
                  />
                }
                label={t('layout.profile')}
                isActive={isActive}
              />
            </div>

            <div className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100'>
              {threads}
              <p className='text-lg'>{t('layout.threads')}</p>
            </div>

            <div className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100'>
              <button onClick={handleClick} className='flex gap-5'>
                {setting}
                <p className='text-lg'>{t('layout.more')}</p>
              </button>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
              >
                <MenuItem onClick={handleClose}>Настройки</MenuItem>
                <MenuItem onClick={handleClose}>Сохраненное</MenuItem>
               <DarkMode/>
                <Language/>
                <MenuItem onClick={handleClose}>Сменить аккаунт</MenuItem>
                <Divider />
                <MenuItem onClick={handleClose}>Выйти</MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </section>
      <div className='ml-[320px]'>{children}</div>
    </div>
  )
}

'use client'
import React, { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import { Menu, MenuItem, Divider, Box, InputBase, IconButton, Drawer, Button, Modal, Typography, Avatar } from '@mui/material'
import { usePathname } from 'next/navigation'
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
import {
  Settings,
  BookmarkBorder,
  DarkModeOutlined,
  Logout,
} from "@mui/icons-material";
import debounce from "lodash.debounce";
import { useUserStore } from '@/hook/GetUser'
import { LogOut, SearchIcon } from 'lucide-react'
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from '@mui/icons-material/Menu';
import Notification from '@/components/notification/Notification'
import Language from '@/components/settings/lahguage'
import DarkMode from '@/components/settings/darkmode'
import useDarkSide from '@/hook/useDarkSide'
import Image from 'next/image'
import { useProfiles } from '@/store/pages/profile/profile/store-profile'
import axios from 'axios'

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
  const [showDropdown, setShowDropdown] = useState(false)
  const open = Boolean(anchorEl)
  const { t } = useTranslation()


  const { stories, fetchStories } = usePostStore()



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


  const [open1, setOpen] = useState(false);
  const [query, setQuery] = useState("")

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const debouncedSearch = useCallback(
    debounce((value) => searchUsers(value), 400),
    []
  )

  useEffect(() => {
    debouncedSearch(query)
    return () => debouncedSearch.cancel()
  }, [query])


  const { users, loading, searchUsers, gethystory, GetHystory, DeleteHystory, AddSearchHystory, DeleteHystoryAll } = useUserStore()
  console.log('users', users);
  console.log('gethystory', gethystory);


  const [open2, setOpen2] = React.useState(false);
  const handleOpen = () => setOpen2(true);
  const handleClose1 = () => setOpen2(false);
  const [openStories, setOpenStories] = useState(false)
  const [storiesData, setStoriesData] = useState([])
  const [storyId, setStoryId] = useState(null)


  useEffect(() => {
    GetHystory()
  }, [GetHystory])


  const logOut = () => {
    localStorage.removeItem('access_token')
    router.push('/login')
    toast('Logged out!')
  }



  const [data, setData] = useState(null)

  const getProfil = async () => {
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
    getProfil()
  }, [])
  console.log("profile", data);


  useEffect(() => {
    fetchStories();
  }, [fetchStories]);


  const DrawerList = (
    <Box className='p-4' role="presentation">
      <div >
        <article className="flex justify-between items-center mb-4">
          <h1 className='text-[32px] font-medium'>Search</h1>
          <IconButton onClick={() => setQuery("")}>
            <CloseIcon onClick={toggleDrawer(false)} />
          </IconButton>
        </article>

        <hr className="mb-4" />

        <div className="relative w-full bg">
          <div className="flex items-center border rounded-md overflow-hidden">
            <div className="px-3">
              <SearchIcon className="text-gray-500" />
            </div>
            <InputBase
              value={query}
              placeholder="Поиск"
              className="flex-1 px-2 py-2"
              onFocus={() => setShowDropdown(true)}
              onClick={handleDialogClose}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {showDropdown && query && (
            <div className="absolute top-full mt-2 w-full bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto z-50">
              {loading && <p className="p-2 text-gray-500">Загрузка...</p>}

              {!loading && users.length === 0 && (
                <p className="p-2 text-gray-500">Нет результатов</p>
              )}

              {users.map((user) => (
                <Link
                  href={`/profile/${user.id}`}
                  key={user.id}
                  className="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
                  onClick={() => { AddSearchHystory(user.id), setQuery('') }}
                >
                  <img
                    src={`${user.avatar ? `http://37.27.29.18:8003/images/${user.avatar}` : "https://www.truckeradvisor.com/media/uploads/profilePics/notFound.jpg"}`}
                    alt={user.userName}
                    className="w-10 h-10 rounded-full border"
                  />
                  <article>
                    <span className="font-medium">{user.userName}</span>
                    <article className='flex gap-2 items-center'>
                      <h1>{user.fullName}</h1>
                      <h1 className='w-[5px] h-[5px] bg-black rounded-full'></h1>
                      <h1>Подписчиков:</h1>
                      <h1>{user.subscribersCount}</h1>
                    </article>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <hr />
      <article className='flex justify-between items-center mt-4 mb-2'>
        <h1 className='text-[20px]'>Recent</h1>
        <h1 className='text-[20px] text-blue-400 hover:cursor-pointer' onClick={handleOpen}>Clear All</h1>
      </article>
      {gethystory.map((el) => (
        <div className='flex items-center hover:bg-gray-100 p-2 gap-2'>
          <img
            src={`${el.users.avatar ? `http://37.27.29.18:8003/images/${el.users.avatar}` : "https://www.truckeradvisor.com/media/uploads/profilePics/notFound.jpg"}`}
            alt={el.elName}
            className="w-10 h-10 rounded-full border hover: cursor-crosshair"
            onClick={() => {
              const userStories = stories.filter(story => story.userId === el.users.id);
              if (userStories.length > 0) {
                setStoriesData(userStories);
                setStoryId(el.users.id);
                setOpenStories(true);
              }
            }}
          />
          <Link
            href={`/profile/${el.users.id}`}
            key={el.id}
            className="p-2 cursor-pointer flex justify-between w-full "
          >
            <article className='flex' >
              <article>
                <span className="font-medium">{el.users.userName}</span>
                <article className='flex gap-2 items-center'>
                  <h1>{el.users.fullName}</h1>
                  <h1 className='w-[5px] h-[5px] bg-black rounded-full'></h1>
                  <h1>Подписчиков:</h1>
                  <h1>{el.users.subscribersCount}</h1>
                </article>
              </article>
            </article>
          </Link>
          <article>
            <button onClick={() => DeleteHystory(el.id)}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
              <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clip-rule="evenodd" />
            </svg>
            </button>
          </article>
        </div>
      ))}
      {openStories && stories.length > 0 ? (
        <StoriesViewer
          data={storiesData}
          id={storyId}
          onClose={() => setOpenStories(false)}
        />
      ) : ''}
    </Box>
  );

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '40%',
    borderRadius: '30px',
    textAlign: 'center',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,

  };

  return (
    <div>
      <Modal
        open={open2}
        onClose={handleClose1}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography sx={{ fontSize: '25px', mt: 2 }} id="modal-modal-title" variant="h6" component="h2">
            Clear search history?
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2, mb: 2 }}>
            You won't be able to undo this. If you clear your search history, you may still see accounts you've searched for as suggested results.
          </Typography>
          <hr />
          <button className='mt-[20px] mb-[10px] font-black text-red-400' onClick={() => { DeleteHystoryAll(); handleClose1(); }}>Clear All</button>
          <hr />
          <button className='mb-[20px] mt-[10px]' onClick={handleClose1}>Not now</button>
        </Box>
      </Modal>
      <Drawer anchor='left' PaperProps={{
        sx: {
          left: "4%",
          width: "30%",
          borderRight: "1px solid #e5e5e5",
          borderTopRightRadius: "20px",
          borderBottomRightRadius: "20px",
        },
      }}
        BackdropProps={{
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0)',
          },
        }}
        open={open1} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      <CreatePost open={dialogOpen} handleClose={handleDialogClose} />
      <section className='w-[320px] h-[100%] fixed border-r-2 border-gray-300'>
        <div className='sideBar h-full pb-[100px]'>
          {/* <div className='m-auto pt-[20px] ml-[20px] flex pb-[10px] mt-[20px]'>
            {pathname == '/reels' ? <NavLink
              href='/'
              icon={video}
              activeIcon={videoActive}
              isActive={isActive}
            /> : ''
            }
            {pathname == '/' ? <NavLink
              href='/'
              icon={homeIcon}
              activeIcon={homeIconActive}
              isActive={isActive}
            /> : ''
            }
            {pathname == '/explore' ? <NavLink
              href='/explore'
              icon={compas}
              activeIcon={compasActive}

              isActive={isActive}
            /> : ''
            }
          </div> */}

          <Link href='/'>
            <Image
              src={'/logo.png'}
              alt='Logo'
              width={184}
              height={51}
              className='ml-[17px] my-[15px] cursor-pointer'
            />
          </Link>

          <div className='flex flex-col justify-between h-full'>
            <div className='flex flex-col gap-2 mt-4'>
              <NavLink
                href='/'
                icon={homeIcon}
                activeIcon={homeIconActive}
                label={t('layout.home')}
                isActive={isActive}
              />
              <button
                onClick={toggleDrawer(true)}
                className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 text-left"
              >
                {searchIcon}
                <p className="text-lg">{t('layout.search')}</p>
              </button>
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


              <Link
                href='/profile'
                className={`flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 ${isActive(
                  '/profile'
                )}`}
              >
                <Avatar
                  src={
                    data?.image
                      ? `http://37.27.29.18:8003/images/${data?.image}`
                      : "/default-avatar.png"
                  }
                  alt={data?.userName}
                  className="rounded-full object-cover"
                  sx={{ width: 25, height: 25 }}
                />
                <p className='text-lg'>{t('layout.profile')}</p>
              </Link>

            </div>


            <div className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100'>
              {threads}
              <p className='text-lg'>{t('layout.threads')}</p>
            </div>

            <div className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              <button onClick={handleClick} className="flex gap-3 items-center">
                <MenuIcon className="text-gray-700 dark:text-gray-300" />
                <p className="text-lg text-gray-800 dark:text-gray-200 font-medium">
                  {t("layout.more")}
                </p>
              </button>

              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                PaperProps={{
                  sx: {
                    borderRadius: "12px",
                    minWidth: "220px",
                    boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
                  },
                }}
              >
                <Link href="/setting">
                  <MenuItem
                    onClick={handleClose}
                    className="flex gap-3 items-center text-gray-700 dark:text-gray-200"
                  >
                    <Settings fontSize="small" />
                    Настройки
                  </MenuItem>
                </Link>

                <Link href="/profile/saved" passHref>
                  <MenuItem
                    onClick={handleClose}
                    className="flex gap-3 items-center text-gray-700 dark:text-gray-200"
                  >
                    <BookmarkBorder fontSize="small" />
                    Сохраненное
                  </MenuItem>
                </Link>

                <MenuItem
                  className="flex gap-3 items-center text-gray-700 dark:text-gray-200"
                >
                  <DarkMode />
                </MenuItem>

                <Divider />

                <MenuItem
                  sx={{ color: "#ed4956", fontWeight: 600 }}
                  className="flex gap-3 items-center"
                  onClick={logOut}
                >
                  <Logout fontSize="small" />
                  Выйти
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </section>
      <div className='ml-[320px]'>{children}</div>
    </div>
  )
}


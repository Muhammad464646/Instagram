"use client"
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import {
  add,
  searchIcon,
  compas,
  compasActive,
  homeIcon,
  homeIconActive,
  message,
  messageActive,
  video,
  videoActive,
} from '@/assets/icon/layout/svg'
import { Box, Drawer, IconButton, InputBase } from '@mui/material'
import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import CloseIcon from "@mui/icons-material/Close";
import { SearchIcon } from 'lucide-react'
import { useUserStore } from '@/hook/GetUser'
import { useTranslation } from 'react-i18next'
import debounce from "lodash.debounce";
import usePostStore from '@/store/pages/home/home'
import StoriesViewer from '@/components/pages/home/storiesView'

export default function BottomNavigation({ children }) {
  const pathname = usePathname()
  const [data, setData] = useState([])
  const [open1, setOpen] = useState(false);
  const { t } = useTranslation()
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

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


  const { users, loading, searchUsers, gethystory, Mobile, DeleteHystory, AddSearchHystory, DeleteHystoryAll, GetHystoryMobile, AddSearchMobile, DeleteHystoryMobile, DeleteHystoryAllMobile } = useUserStore()
    const { stories, fetchStories } = usePostStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [open2, setOpen2] = useState(false);
  const handleOpen = () => setOpen2(true);
  
    const [openStories, setOpenStories] = useState(false)
    const [storiesData, setStoriesData] = useState([])
    const [storyId, setStoryId] = useState(null)

  const handleDialogOpen = () => {
    setDialogOpen(true)
  }

  console.log('dsauhjik', Mobile);

  const handleDialogClose = () => {
    setDialogOpen(false)
  }


    useEffect(() => {
      fetchStories();
    }, [fetchStories]);
  
  

  const [query, setQuery] = useState("")

  const DrawerList = (
    <Box className='p-4' role="presentation">
      <div >
        <article className="flex justify-between items-center mb-4">
          <h1 className='text-[32px] font-medium'>Search</h1>
          <IconButton onClick={() => { setQuery(""), setOpen(false) }}>
            <CloseIcon onClick={toggleDrawer(false)} />
          </IconButton>
        </article>

        <hr className="mb-4" />

        <div className="relative w-full bg">
          <div className="flex items-center border rounded-md overflow-hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (query.trim() !== "") {
                  AddSearchMobile(query);
                  setQuery("");
                  setShowDropdown(false);
                }
              }}
            >
              <div className="flex items-center  rounded-md overflow-hidden">
                <div className="px-3">
                  <SearchIcon className="text-gray-500" />
                </div>
                <InputBase
                  value={query}
                  placeholder="Поиск"
                  className="flex-1 px-2 py-2"
                  onFocus={() => setShowDropdown(true)}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </form>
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
                  onClick={() => { AddSearchHystory(user.id), setOpen(false), setQuery('') }}
                >
                  <img
                    src={`http://37.27.29.18:8003/images/${user.avatar}`}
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
        <h1 className='text-[20px] text-blue-400 hover:cursor-pointer' onClick={() => { DeleteHystoryAll(), DeleteHystoryAllMobile() }}>Clear All</h1>
      </article>
      {gethystory.map((el) => (
        <div className='flex items-center hover:bg-gray-100 p-2 gap-2'>
          <img
            src={`http://37.27.29.18:8003/images/${el.users.avatar}`}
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
            className=" cursor-pointer flex justify-between w-full "
          >
            <article className='flex'>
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
            <article>
              <button onClick={() => DeleteHystory(el.id)}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clip-rule="evenodd" />
              </svg>
              </button>
            </article>
          </Link>
        </div>
      ))}
      {Mobile.map((el) => (
        <div className='flex justify-between items-center hover:bg-gray-100 p-2'>
          <Link
            href={'/NotFound'}
            key={el.id}
            className="p-2 hover:bg-gray-100 cursor-pointer flex  justify-between items-center"
            onClick={() => setOpen(false)}
          >
            <h1>{el.text}</h1>
          </Link>
          <button onClick={() => DeleteHystoryMobile(el.id)}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
            <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clip-rule="evenodd" />
          </svg>
          </button>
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

  const debouncedSearch = useCallback(
    debounce((value) => searchUsers(value), 400),
    []
  )

  useEffect(() => {
    debouncedSearch(query)
    return () => debouncedSearch.cancel()
  }, [query])

  useEffect(() => {
    GetHystoryMobile()
  }, [GetHystoryMobile])
  return (
    <>
      <Drawer anchor='bottom' PaperProps={{
        sx: {
          width: "100%",
          height: '90%',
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

          <button
            onClick={toggleDrawer(true)}
          >
            {searchIcon}
            <p className="text-lg"></p>
          </button>

          <Link href="/reels">
            <div className={iconClass}>
              {pathname === '/reels' ? icons['/reels'].active : icons['/reels'].inactive}
            </div>
          </Link>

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
    </>
  )
}

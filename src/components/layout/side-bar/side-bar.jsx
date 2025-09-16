"use client"
import debounce from 'lodash.debounce';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg';
import { IconButton, InputBase, Menu, MenuItem } from '@mui/material';
import CloseIcon from "@mui/icons-material/Close";
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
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
  savedIcon,
  problemIcon,
  threads,
} from '@/assets/icon/layout/svg';
import { useUserStore } from '@/hook/GetUser';
import { SearchIcon } from 'lucide-react';


const NavLink = ({ href, icon, activeIcon, label, isActive }) => (
  <Link
    href={href}
    className={`flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 ${isActive(href)}`}
  >
    {isActive(href) ? activeIcon : icon}
    <p className="text-lg">{label}</p>
  </Link>
);


export default function SideBar({ children }) {
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { t } = useTranslation();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const isActive = (path) => pathname === path ? 'font-bold' : 'font-normal';

  const [open1, setOpen] = useState(false);
  const [query, setQuery] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)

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

  const { users, loading, searchUsers, AddSearchHystory } = useUserStore()
  console.log('users', users);
  


  const DrawerList = (
      <Box sx={{ width: 350, p: 4, backgroundColor: "#fafafa" }} role="presentation">
      <div>
        <article className="flex justify-between items-center mb-4">
          <h1 className='text-[32px] font-medium'>Search</h1>
          <IconButton onClick={() => setQuery("")}>
            <CloseIcon onClick={toggleDrawer(false)} />
          </IconButton>
        </article>
      
        <hr className="mb-4" />

        <div className="relative w-full">
          <div className="flex items-center border rounded-md overflow-hidden">
            <div className="px-3">
              <SearchIcon className="text-gray-500" />
            </div>
            <InputBase
              value={query}
              placeholder="Поиск"
              className="flex-1 px-2 py-2"
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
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
                <div
                  key={user.id}
                  className="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
                  onClick={() => console.log("Открыть профиль:", user.userName)}
                >
                  <img
                    src={`http://37.27.29.18:8003/images/${user.avatar}`}
                    alt={user.userName}
                    className="w-10 h-10 rounded-full border"
                  />
                  <span className="font-medium">{user.userName}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Box>
  );
  return (

    <div>
      <Drawer open={open1} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      <section className="w-[320px] h-[100%] fixed  border-r-2 border-gray-300">
        <div className="sideBar h-full pb-[100px]">
          <div className="m-auto pt-[20px] ml-[20px] flex pb-[10px] mt-[20px]">
            {homeIcon}
          </div>
          <div className="flex flex-col justify-between h-full">
            <div className="flex flex-col gap-2 mt-4">
              <NavLink href="/" icon={homeIcon} activeIcon={homeIconActive} label={t('layout.home')} isActive={isActive} />
              <button
                onClick={toggleDrawer(true)}
                className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 text-left"
              >
                {searchIcon}
                <p className="text-lg">{t('layout.search')}</p>
              </button>
              <NavLink href="/explore" icon={compas} activeIcon={compasActive} label={t('layout.explore')} isActive={isActive} />
              <NavLink href="/reels" icon={video} activeIcon={videoActive} label={t('layout.reels')} isActive={isActive} />
              <NavLink href="/chats" icon={message} activeIcon={messageActive} label={t('layout.message')} isActive={isActive} />
              <NavLink href="/notification" icon={like} activeIcon={likeActive} label={t('layout.notification')} isActive={isActive} />

              <div className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 cursor-pointer">
                {action}
                <p className="text-lg">{t('layout.create')}</p>
              </div>

              <NavLink href="/profile" icon={<Image className={`${pathname === '/profile' ? 'border-2 border-black rounded-full' : ''} h-10 w-10`} src={Profile} alt="Profile" />} label={t('layout.profile')} isActive={isActive} />
            </div>

            <div className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100">
              {threads}
              <p className="text-lg">{t('layout.threads')}qdw</p>
            </div>

            <div className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100">
              <button onClick={handleClick} className="flex gap-5">
                {setting}
                <p className="text-lg">{t('layout.more')}</p>
              </button>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
              >
              </Menu>
            </div>
          </div>
        </div>
      </section>
      <div className="ml-[320px]">
        {children}
      </div>
    </div>
  );
}

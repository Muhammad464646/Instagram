"use client"

import React, { useEffect, useState } from "react"
import ReactDOM from "react-dom"
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  IconButton,
  CircularProgress,
} from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import { usePosts, useSubscribers } from "@/store/pages/notification/notification"
import Link from "next/link"

const SimpleNotificationsDrawer = ({ open, onClose }) => {
  const { data, loading, error, getSubscribers, followToUser } = useSubscribers()
  const { data: posts, loading: postsLoading, error: postsError, getPosts } = usePosts()

  const [isMounted, setIsMounted] = useState(open)
  const [isVisible, setIsVisible] = useState(open)

  useEffect(() => {
    if (open) {
      setIsMounted(true)
      setTimeout(() => setIsVisible(true), 20)
      getSubscribers()
    } else {
      setIsVisible(false)
      const timeout = setTimeout(() => setIsMounted(false), 300)
      return () => clearTimeout(timeout)
    }
  }, [open])
  console.log(posts);


  if (!isMounted) return null

  const renderSection = (title, items) => (
    <Box key={title} sx={{ mb: 2 }}>
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: "14px",
          px: 2,
          py: 1,
          color: "#262626",
          fontFamily: "'Instagram Sans', 'Roboto', sans-serif",
        }}
      >
        {title}
      </Typography>

      <List disablePadding>
        {items.map(({ id, userShortInfo }) => (

          <ListItem
            key={id}
            sx={{
              px: 2,
              py: 1,
              alignItems: "center",
              cursor: "pointer",
              "&:hover": { backgroundColor: "#fafafa" },
            }}
            secondaryAction={
              <button
                onClick={() =>
                  followToUser(userShortInfo.userId, userShortInfo.isSubscriber)
                }
                className={`px-4 py-[4px] rounded-[8px] font-semibold text-[13px] transition-all active:scale-95 ${userShortInfo.isSubscriber
                  ? "bg-white border border-[#dbdbdb] text-[#262626] hover:bg-[#fafafa]"
                  : "bg-[#0095f6] text-white hover:bg-[#1877f2]"
                  }`}
              >
                {userShortInfo.isSubscriber ? "Подписан" : "Подписаться"}
              </button>
            }
          >
            <Link href={`/profile/${userShortInfo.userId}`}>
              <ListItemAvatar>
                <Avatar
                  src={"http://37.27.29.18:8003/images/" + userShortInfo.userPhoto || "/default-avatar.png"}
                  alt={userShortInfo.userName}
                  sx={{ width: 44, height: 44 }}
                  onClick={onClose} // <- добавляем здесь
                />
              </ListItemAvatar>
            </Link>
            <Link href={`/profile/${userShortInfo.userId}`}>
              <ListItemText
                primary={
                  <Typography
                    sx={{ fontSize: "14px", color: "#262626", lineHeight: 1.4 }}
                    onClick={onClose} // <- и здесь
                  >
                    <b className="truncate w-[10%]">{userShortInfo.userName}</b> подписался(-ась) на вас
                  </Typography>
                }
                secondary={
                  <Typography sx={{ fontSize: "12px", color: "#8e8e8e", mt: 0.5 }} onClick={onClose}>
                    недавно
                  </Typography>
                }
              />
            </Link>

          </ListItem>
        ))}
      </List>
    </Box>
  )

  const drawer = (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: { xs: 0, sm: 65 },
        width: { xs: "100%", sm: 400 },
        height: "100vh",
        backgroundColor: "#fff",
        borderRight: "1px solid #dbdbdb",
        borderLeft: "1px solid #dbdbdb",
        display: "flex",
        flexDirection: "column",
        zIndex: 9999,
        transform: isVisible ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s ease-in-out",
      }}
    >
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #dbdbdb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            fontFamily: "'Instagram Sans', 'Roboto', sans-serif",
          }}
        >
          Уведомления
        </Typography>
        <IconButton size="small" onClick={onClose}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: "auto", p: 2 }}>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress size={28} />
          </Box>
        )}

        {error && (
          <Typography sx={{ color: "red", textAlign: "center", mt: 2 }}>
            {error}
          </Typography>
        )}

        {!loading && !error && data.length > 0 && renderSection("Сегодня", data)}

        {!loading && !error && data.length === 0 && (
          <Typography sx={{ color: "#8e8e8e", textAlign: "center", mt: 4 }}>
            Пока уведомлений нет
          </Typography>
        )}
      </Box>
    </Box>
  )

  return typeof window !== "undefined"
    ? ReactDOM.createPortal(drawer, document.body)
    : null
}

export default SimpleNotificationsDrawer

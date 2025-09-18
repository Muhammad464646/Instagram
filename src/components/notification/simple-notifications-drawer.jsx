"use client";

import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useSubscribers } from "@/store/pages/notification/notification";

const SimpleNotificationsDrawer = ({ open, onClose }) => {
  const { data, getSubscribers } = useSubscribers();

  const [isMounted, setIsMounted] = useState(open);
  const [isVisible, setIsVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setIsMounted(true);
      setTimeout(() => setIsVisible(true), 20);
    } else {
      setIsVisible(false);
      const timeout = setTimeout(() => setIsMounted(false), 700);
      return () => clearTimeout(timeout);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      getSubscribers();
    }
  }, [open, getSubscribers]);
  
//  console.log(getSubscribers);
 
  if (!isMounted) return null;

  const notifications = {
    today: [
      {
        id: 1,
        user: "firrddavs",
        avatar: "/diverse-user-avatars.png",
        message: "и другие поставили «Нравится» вашей истории.",
        time: "6 ч.",
      },
    ],
    yesterday: [
      {
        id: 2,
        user: "sayodakmm",
        avatar: "/diverse-woman-avatar.png",
        message: "подписался(-ась) на вас.",
        time: "1 дн.",
      },
      {
        id: 3,
        user: "umedak7",
        avatar: "/man-avatar.png",
        message: "подписался(-ась) на вас.",
        time: "1 дн.",
      },
    ],
    thisWeek: [
      {
        id: 4,
        user: "mqqweez1",
        avatar: "/diverse-girl-avatar.png",
        message: "и ещё 221 поставили «Нравится» вашему комментарию.",
        time: "3 дн.",
      },
    ],
  };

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
        {items.map(({ id, user, avatar, message, time }) => (
          <ListItem
            key={id}
            sx={{
              px: 2,
              py: 1,
              alignItems: "flex-start",
              cursor: "pointer",
              "&:hover": { backgroundColor: "#fafafa" },
            }}
          >
            <ListItemAvatar>
              <Avatar src={avatar} alt={user} sx={{ width: 44, height: 44 }} />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography
                  sx={{ fontSize: "14px", color: "#262626", lineHeight: 1.4 }}
                >
                  <b>{user}</b> {message}
                </Typography>
              }
              secondary={
                <Typography sx={{ fontSize: "12px", color: "#8e8e8e", mt: 0.5 }}>
                  {time}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const drawer = (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: { xs: 0, sm: 320 },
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

      <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
        {renderSection("Сегодня", notifications.today)}
        {renderSection("Вчера", notifications.yesterday)}
        {renderSection("На этой неделе", notifications.thisWeek)}
      </Box>
    </Box>
  );

  return typeof window !== "undefined"
    ? ReactDOM.createPortal(drawer, document.body)
    : null;
};

export default SimpleNotificationsDrawer;

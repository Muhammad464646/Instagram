"use client";
import Link from "next/link";
import { useChatStore } from "@/store/pages/chat/chat";
import { useEffect } from "react";
import Skeleton from "@mui/material/Skeleton";

export default function DefaultChat() {
  const { chats, loading, error, getChats, profile, getProfile } =
    useChatStore();

  useEffect(() => {
    getChats();
    getProfile();
  }, [getChats, getProfile]);

  if (loading)
    return (
      <div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
        <div className="flex items-center p-[8px]">
          <Skeleton variant="circular" width={55} height={55} />
          <div className="flex flex-col ">
            <Skeleton variant="text" width={200} />
            <Skeleton variant="text" height={20} width={100} />
          </div>
        </div>
      </div>
    );
  if (error)
    return <p className="text-center mt-10 text-red-500">Error: {error}</p>;

  return (
    <div className="min-h-screen p-4">
      <div className="mb-6 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {profile?.userName}
        </h1>
      </div>

      {chats.length === 0 ? (
        <p className="text-center text-gray-500">No chats found.</p>
      ) : (
        <ul className="space-y-2 max-h-[80vh] w-[500px] overflow-y-auto">
          {chats.map((chat) => (
            <Link href={`/chats/${chat.chatId}`}>
              <li
                key={chat.chatId}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-200 transition cursor-pointer"
              >
                {chat.receiveUserImage ? (
                  <img
                    src={`http://37.27.29.18:8003/images/${chat.receiveUserImage}`}
                    alt={chat.receiveUserName}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gray-400 flex items-center justify-center text-white text-xl font-bold">
                    {chat.receiveUserName?.[0].toUpperCase() || "?"}
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-gray-900">
                      {chat.receiveUserName}
                    </h2>
                    <span className="text-xs text-gray-500 ">14 ч.</span>
                  </div>
                  <p className="text-gray-500  text-sm truncate">
                    {chat.receiveUserName} отправил(-а) вложение
                  </p>
                </div>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}

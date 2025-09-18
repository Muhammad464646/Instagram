"use client"
import { commentIcon, emptyLike, heartIcon, sendIcon, useDataExplore } from "@/store/pages/explore/explore";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { like } from "@/assets/icon/layout/svg";
const cancelIcon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8">
    <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
</svg>
const emojiIcon = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
</svg>
const videoIcon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8"> <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" /> </svg>
const oneMoreImageIcon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6"> <path d="M16.5 6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3v-6A4.5 4.5 0 0 1 10.5 6h6Z" /> <path d="M18 7.5a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3H18Z" /> </svg>
export default function Explore() {
    const { data, GetExplore, postLike, GetComments, comments } = useDataExplore((state) => state);
    const [media, setMedia] = useState([]);
    const [userName, setUserName] = useState("");
    const [infoModal, setInfoModal] = useState(false);
    const [likes, setLikes] = useState("");
    const [likesToggle, setLikesToggle] = useState(false);
    const [postId, setPostId] = useState(null);

    const showInfoModal = async (post) => {
        setInfoModal(true);
        const files = post.images.map(img => `http://37.27.29.18:8003/images/${img}`);
        setMedia(files);
        setUserName(post.userName);
        setLikes(post.postLikeCount);
        setPostId(post.postId);

        // загружаем комменты
        await GetComments(post.postId);
    };

    useEffect(() => {
        GetExplore();
    }, []);

    return (
        <div>
            {infoModal && (
                <div className="flex items-center justify-center fixed z-50 inset-0 bg-black/60">
                    <div className="flex flex-col gap-[20px] w-[90%] mx-auto h-[90vh] bg-white">
                        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                            <div className="lg:w-[50%] w-[90%] h-[90vh] lg:h-[80vh]">
                                <Swiper
                                    modules={[Navigation, Pagination]}
                                    navigation
                                    pagination={{ clickable: true }}
                                    spaceBetween={10}
                                    slidesPerView={1}
                                    className="h-full"
                                >
                                    {media.map((file, i) => (
                                        <SwiperSlide key={i} className="relative h-full">
                                            {file.endsWith(".mp4") ? (
                                                <video
                                                    src={file}
                                                    className="w-full h-full rounded object-cover"
                                                    loop
                                                    autoPlay
                                                />
                                            ) : (
                                                <div className="w-full h-full relative rounded overflow-hidden">
                                                    <Image
                                                        src={file}
                                                        alt={`image-${i}`}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            )}
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            {/* правая колонка */}
                            <div className="flex flex-col justify-between min-h-[70vh] p-[20px] w-[50%]">
                                <div className="flex items-center gap-[20px]">
                                    <h1 className="text-xl font-semibold">{userName}</h1>
                                    <span className="mt-[-20px] text-[40px]">.</span>
                                    <span className="text-blue-500 font-bold">Подписаться</span>
                                </div>

                                {/* 🗨️ Комментарии */}
                                <div className="flex flex-col gap-2 overflow-y-auto max-h-[40vh]">
                                    {comments.length > 0 ? (
                                        comments.map((com, idx) => (
                                            <div key={idx} className="flex flex-col bg-white p-2 rounded shadow">
                                                <span className="font-semibold">{com.userName}</span>
                                                <p>{com.comment}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-gray-500">Комментариев пока нет</p>
                                    )}
                                </div>

                                {/* ❤️ Лайки */}
                                <div className="flex flex-col">
                                    <div className="flex gap-4 font-semibold">
                                        <h1
                                            onClick={() => {
                                                if (!likesToggle) {
                                                    setLikes((prev) => prev + 1);
                                                    setLikesToggle(true);
                                                    postLike(postId);
                                                } else {
                                                    setLikes((prev) => prev - 1);
                                                    setLikesToggle(false);
                                                }
                                            }}
                                        >
                                            {!likesToggle ? emptyLike : heartIcon}
                                        </h1>
                                        {/* <h1>{commentIcon}</h1> */}
                                        <h1>{sendIcon}</h1>
                                    </div>
                                    <div className="flex flex-col">
                                        <h1>Отметки нравится: {likes}</h1>
                                        <span>1 августа</span>
                                    </div>
                                    <hr className="border-gray-300" />
                                    <div className="flex items-center w-full justify-between">
                                        <div className="relative w-full flex items-center">
                                            <span className="absolute">{emojiIcon}</span>
                                            <input type="text" className="w-full outline-none p-[10px] pl-[30px]" placeholder="Добавьте комментарии" />
                                        </div>
                                        <button className="text-blue-500">Опубликовать</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="absolute top-[20px] text-white right-[20px] z-50" onClick={() => setInfoModal(false)}>
                            {cancelIcon}
                        </button>
                    </div>
                </div>
            )}

            {/* Сетка постов */}
            <div className="grid grid-cols-3 gap-[9px] p-2">
                {data?.map((post, index) => {
                    const file = post.images?.[0];
                    const fileUrl = `http://37.27.29.18:8003/images/${file}`;
                    return (
                        <div
                            key={index}
                            onClick={() => showInfoModal(post)}
                            className="relative aspect-square group cursor-pointer"
                        >
                            {/* иконки видео/мультифото */}
                            {file?.endsWith(".mp4") && (
                                <div className="absolute right-4 top-4 bg-black/10 p-1 rounded z-20 text-white">
                                    {videoIcon}
                                </div>
                            )}
                            {post.images.length > 1 && (
                                <div className="absolute right-4 top-4 bg-black/10 p-1 rounded z-20 text-white">
                                    {oneMoreImageIcon}
                                </div>
                            )}

                            {file?.endsWith(".mp4") ? (
                                <video src={fileUrl} className="w-full h-full object-cover" muted loop />
                            ) : (
                                <Image src={fileUrl} alt="post image" fill className="object-cover" />
                            )}

                            <div className="absolute inset-0 hidden group-hover:flex items-center justify-center gap-4 z-10 text-white font-semibold">
                                <h1 className="flex items-center gap-[10px]">{heartIcon} {post.postLikeCount}</h1>
                                <h1 className="flex items-center gap-[10px]">{commentIcon} {post.commentCount}</h1>
                            </div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

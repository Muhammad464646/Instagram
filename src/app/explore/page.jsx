"use client"
import { cancelIcon, commentIcon, emojiIcon, emptyLike, emptySaveIcon, heartIcon, muteOff, muteOn, oneMoreImageIcon, sendIcon, useDataExplore, userIcon, videoIcon } from "@/store/pages/explore/explore";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import dynamic from "next/dynamic";
import { UserIcon } from "lucide-react";
const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });


export default function Explore() {
    const [isClient, setIsClient] = useState(false);
    const commentsRef = useRef(null);
    const [commentPost, setCommentPost] = useState(null)
    const { data, GetExplore, postLike, addComment, GetUsers, data_Users } = useDataExplore((state) => state);
    const [media, setMedia] = useState([]);
    const [userName, setUserName] = useState("");
    const [infoModal, setInfoModal] = useState(false);
    const [likes, setLikes] = useState(0);
    const [liked, setLiked] = useState(false);
    const [ava, setAva] = useState(null);
    const [postId, setPostId] = useState(null);
    const [mute, setMute] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [pause, setPause] = useState(false);
    const videoRef = useRef(null);
    const [published, setPublished] = useState(null);
    const [text, setText] = useState("");

    const showInfoModal = async (post) => {
        setInfoModal(true);
        setCommentPost(post);
        const files = post.images.map(img => `http://37.27.29.18:8003/images/${img}`);
        setMedia(files);
        setUserName(post.userName);
        setLiked(post.postLike); // сервер должен отдавать true/false
        setLikes(Number(post.postLikeCount));
        setPostId(post.postId);
        setPublished(new Date(post.datePublished));
        setAva(data_Users.avatar);
        // загружаем комменты
    };
    useEffect(() => setIsClient(true), []);

    useEffect(() => {
        if (infoModal) {
            // когда модалка открыта — блокируем скролл страницы
            document.body.style.overflow = "hidden";
        } else {
            // когда модалка закрыта — возвращаем как было
            document.body.style.overflow = "auto";
        }

        // очистка на всякий случай
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [infoModal]);

    useEffect(() => {
        GetUsers();
    }, []);

    useEffect(() => {
        GetExplore();
    }, []);

    return (
        <div>
            {infoModal && (
                <div className="flex items-center justify-center fixed z-50 inset-0 bg-black/60">
                    <div className="flex flex-col gap-[20px] rounded w-full lg:w-[65%] mx-auto h-[100vh] lg:h-[90vh] bg-white">
                        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                            <div className="lg:w-[50%] w-[90%] m-auto lg:h-[90vh]">
                                <div className="flex items-center py-[20px] justify-between lg:hidden">
                                    <h1 className="text-xl font-semibold">{userName}</h1>
                                    <span className="text-blue-500 font-bold">Подписаться</span>
                                    <button onClick={() => setInfoModal(false)}>
                                        {cancelIcon}
                                    </button>
                                </div>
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
                                                <div className="relative w-full h-full">
                                                    <video
                                                        src={file}
                                                        ref={videoRef}
                                                        className="lg:w-full lg:h-full rounded-l object-cover"
                                                        loop
                                                        autoPlay
                                                        onClick={() => { pause ? videoRef.current.play() : videoRef.current.pause(); setPause(!pause); }}
                                                        muted={mute}
                                                    />

                                                    <div
                                                        className="absolute bottom-2 right-2 bg-black/50 text-white lg:p-2 rounded-full cursor-pointer"
                                                        onClick={() => setMute((prev) => !prev)}
                                                    >
                                                        {mute ? muteOff : muteOn}
                                                    </div>
                                                    {pause && (
                                                        <div
                                                            className="absolute inset-0 text-white flex items-center justify-center bg-black/50 rounded-full lg:p-2 w-[10%] h-[6vh] my-auto mx-auto text-2xl z-50 cursor-pointer"
                                                            onClick={() => {
                                                                setPause((prev) => !prev)
                                                                videoRef.current.play();
                                                                setPause(false);
                                                            }}
                                                        >
                                                            {videoIcon}
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <div className="lg:w-full lg:h-full relative rounded-l overflow-hidden">
                                                    <Image
                                                        src={file}
                                                        alt={`image-${i}`}
                                                        width={300}
                                                        height={300}
                                                        className="lg:w-full lg:h-full object-cover"
                                                    />
                                                </div>
                                            )}
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            {/* правая колонка */}
                            <div className="lg:flex hidden flex-col justify-between lg:h-[90vh]  lg:p-[20px] lg:w-[50%]">
                                <div className="flex items-center gap-[20px]">
                                    <h1 className="text-xl font-semibold">{userName}</h1>
                                    <span className="mt-[-20px] text-[40px]">.</span>
                                    <span className="text-blue-500 font-bold">Подписаться</span>
                                </div>
                                <hr className="border-gray-300 py-2" />
                                {/* 🗨️ Комментарии */}
                                <div ref={commentsRef} className="flex flex-col gap-5 overflow-y-auto h-[60vh]">
                                    {commentPost?.comments?.map((com, idx) => (
                                        <div key={idx} className="flex flex-col gap-2">
                                            <div key={idx} className="flex items-start gap-2">
                                                <div className="flex items-center gap-4">
                                                    <Image
                                                        alt={com.userName}
                                                        width={20}
                                                        height={20}
                                                        className="rounded-full w-7 h-7 object-cover"
                                                        src={com.userImage
                                                            ? `http://37.27.29.18:8003/images/${com.userImage}`
                                                            : userIcon}
                                                    />
                                                    <span className="font-semibold">{com.userName}</span>
                                                </div>
                                                <p>{com.comment}</p>
                                            </div>
                                            <div className="ml-[11%]">
                                                {com.dateCommented && (
                                                    <span className="text-[12px] text-gray-500">
                                                        {new Date(com.dateCommented).toLocaleDateString("ru-RU", {
                                                            day: "numeric",
                                                            month: "long"
                                                        })}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <hr className="border-gray-200 py-2" />
                                {/* ❤️ Лайки */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-4 font-semibold">
                                            <h1
                                                onClick={() => {
                                                    postLike(postId);
                                                    setLiked(prev => !prev);
                                                    setLikes(prev => prev + (liked ? -1 : 1));
                                                }}
                                            >
                                                {liked ? heartIcon : emptyLike}
                                            </h1>
                                            <h1>{commentIcon}</h1>
                                            <h1>{sendIcon}</h1>
                                        </div>
                                        <h1>{emptySaveIcon}</h1>
                                    </div>
                                    <div className="flex flex-col">
                                        <h1>Отметки нравится: {likes}</h1>
                                        {published && (
                                            <span className="text-[12px] text-gray-600">
                                                {published.toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}
                                            </span>
                                        )}
                                    </div>
                                    <hr className="border-gray-300" />
                                    <div className="flex items-center w-full justify-between">
                                        <div className="relative w-full flex items-center">
                                            <span
                                                className="absolute cursor-pointer"
                                                onClick={() => setShowPicker((prev) => !prev)}
                                            >
                                                {emojiIcon}
                                            </span>
                                            <input
                                                type="text"
                                                value={text}
                                                onChange={(e) => setText(e.target.value)}
                                                className="w-full outline-none p-[10px] pl-[30px] rounded"
                                                placeholder="Добавьте комментарий"
                                            />
                                            {showPicker && isClient && (
                                                <div className="absolute bottom-12 left-0 z-50">
                                                    <EmojiPicker
                                                        onEmojiClick={(emoji) => setText((prev) => prev + emoji.emoji)}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            disabled={text.length === 0}
                                            className={`${text.length > 0 ? "text-blue-500" : "text-blue-500 opacity-50"}`}
                                            onClick={async () => {
                                                if (!text.trim()) return;
                                                await addComment(postId, text);
                                                setText(""); // очищаем поле после добавления
                                                // обновляем локальный комментарий в модалке
                                                setCommentPost((prev) => ({
                                                    ...prev,
                                                    comments: prev.comments ? [...prev.comments, { comment: text, userName: "Вы", userImage: UserIcon, dateCommented: new Date() }] : [{ comment: text, userName: "Вы", userImage: null, dateCommented: new Date() }]
                                                }));
                                                commentsRef.current?.scrollTo({ top: commentsRef.current.scrollHeight, behavior: "smooth" });
                                            }}
                                        >
                                            Опубликовать
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="absolute lg:flex hidden top-[20px] text-white right-[20px] z-50" onClick={() => setInfoModal(false)}>
                            {cancelIcon}
                        </button>
                    </div>
                </div>
            )
            }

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
                                <h1 className="flex items-center gap-[10px]">
                                    {post.postLike ? heartIcon : emptyLike} {post.postLikeCount}
                                </h1>
                                <h1 className="flex items-center gap-[10px]">{commentIcon} {post.commentCount}</h1>
                            </div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition" />
                        </div>
                    );
                })}
            </div>
        </div >
    );
}

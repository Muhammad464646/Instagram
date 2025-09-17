'use client'

import { commentIcon, heartIcon, sendIcon, useData } from "@/store/pages/explore/explore";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Explore() {
    const { data, GetExplore } = useData((state) => state);
    const [media, setMedia] = useState([]);
    const [userName, setUserName] = useState("");
    const [infoModal, setInfoModal] = useState(false);

    const videoIcon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8"> <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" /> </svg>
    const oneMoreImageIcon = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6"> <path d="M16.5 6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3v-6A4.5 4.5 0 0 1 10.5 6h6Z" /> <path d="M18 7.5a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3H18Z" /> </svg>

    const showInfoModal = (post) => {
        setInfoModal(true);
        const files = post.images.map(img => `http://37.27.29.18:8003/images/${img}`);
        setMedia(files);
        setUserName(post.userName);
    };
    useEffect(() => {
        GetExplore();
    }, []);

    return (
        <div>
            {infoModal && (
                <div className="flex items-center justify-center fixed z-50 inset-0 bg-black/60">
                    <div className="flex flex-col gap-[20px] w-[90%] m-auto bg-white">
                        <div className="flex items-start gap-4">
                            {media.map((file, i) =>
                                file.endsWith(".mp4") ? (
                                    <video
                                        key={i}
                                        src={file}
                                        className="w-[800px] h-[800px] rounded object-cover"
                                        controls
                                        loop
                                        autoPlay
                                    />
                                ) : (
                                    <div className="w-[800px] h-[800px] rounded relative overflow-hidden">
                                        <Image
                                            src={file}
                                            alt={`image-${i}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )
                            )}
                            <div className="flex flex-col justify-between min-h-[70vh] p-[20px]">
                                <div className="flex items-center gap-[20px]">
                                    {/* <Image src={`http://37.27.29.18:8003/images/${media[0]?.userImage}`} /> */}
                                    <h1 className="text-xl font-semibold">{userName}</h1>
                                    <span className="mt-[-20px] text-[40px]">.</span>
                                    <span className="text-blue-500 font-bold">Подписаться</span>
                                </div>
                                <div className="flex gap-4 font-semibold">
                                    <h1>{heartIcon}</h1>
                                    <h1>{commentIcon}</h1>
                                    <h1>{sendIcon}</h1>
                                </div>
                            </div>
                        </div>
                        <button onClick={() => setInfoModal(false)} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">	Close	</button>
                    </div>
                </div>
            )}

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
                                <video
                                    src={fileUrl}
                                    className="w-full h-full object-cover"
                                    autoPlay
                                    muted
                                    loop
                                />
                            ) : (
                                <Image
                                    src={fileUrl}
                                    alt="post image"
                                    fill
                                    className="object-cover"
                                />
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

import React, { useRef, useState } from "react";
import Picker from "emoji-picker-react";
import Image from "next/image";
import "./stylle.css";
const ComentModal = ({ post, onClose }) => {
  const [value, setValue] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const inputRef = useRef(null);

  const handleEmojiClick = (emojiObject) => {
    setValue((prev) => prev + emojiObject.emoji);
    inputRef.current.focus();
  };

  
  return (
    <div className="w-[350px] absolute shadow-md right-[15px] px-[30px] py-[10px] rounded-[5px] bottom-[300px]">
      <div className="flex items-center h-[40px] gap-[55px]">
        <button onClick={onClose}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
        <h1 className="text-[18px] font-bold">Комментарии</h1>
      </div>
      <div className="comments-list flex flex-col py-[30px] gap-[20px] max-h-[350px] overflow-scroll">
        {post?.comments?.length > 0 ? (
          post.comments.map((comment) => (
            <div
              key={comment.postCommentId}
              className="flex items-center gap-2"
            >
              <div className="w-[35px] h-[35px] rounded-full overflow-hidden">
                <Image
                  width={100}
                  height={100}
                  src={
                    comment.userImage
                      ? `http://37.27.29.18:8003/images/${comment.userImage}`
                      : "/image.png"
                  }
                  alt={comment.userName}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">{comment.userName}</span>
                <span className="text-sm text-gray-500">{comment.comment}</span>
              </div>
            </div>
          ))
        ) : (
          <h1 className="text-center text-gray-400">Нет комментариев</h1>
        )}
      </div>
      <div className="h-[43px] border-[1px] border-[#dbdbdb] bg-[#f0f0f0] rounded-[50px] flex justify-between items-center p-[4px]">
        <div className="h-[100%] w-[33px] bg-amber-800 rounded-full">
          <Image
            width={100}
            height={100}
            src={
              post.userImage
                ? `http://37.27.29.18:8003/images/${post?.userImage}`
                : "/image.png"
            }
            className="w-[100%] h-[100%] rounded-full"
          />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Добавьте комментарий..."
          className="flex-1 px-3 py-2 text-[16px] bg-transparent outline-none"
        />
        <button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
            />
          </svg>
        </button>

        <button
          onClick={() => setShowPicker(!showPicker)}
          className="emojiBtn text-[gray] mr-[5px]"
        >
          <svg
            aria-label="Смайлик"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Смайлик</title>
            <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z"></path>
          </svg>
        </button>
        {showPicker && (
          <div className="absolute bottom-[50px] right-0 z-50">
            <Picker onEmojiClick={handleEmojiClick} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ComentModal;

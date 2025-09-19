"use client";
import axiosRequest from '@/lib/axiosRequest'
import { useEffect, useState } from "react";

export default function AvatarUploader() {
  const [image, setImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
	const [postId,setPostId]=useState(localStorage.getItem('postId')||161)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImage(ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!image || !postId) {
      alert("Выберите изображение и убедитесь, что PostId передан.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      const fileInput = document.getElementById("fileInput");
      if (!fileInput?.files[0]) {
        throw new Error("Файл не выбран");
      }

      const formData = new FormData();
      formData.append("Image", fileInput.files[0]); // Сервер ожидает поле "Image"

      const response = await axiosRequest.post(
        `http://37.27.29.18:8003/Story/AddStories?PostId=${postId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200) {
        alert("История успешно загружена!");
        // Опционально: сбросить форму
        setImage(null);
        document.getElementById("fileInput").value = "";
      }
    } catch (error) {
      console.error("Ошибка при загрузке:", error);
      setUploadError(
        error.response?.data?.message ||
        error.message ||
        "Неизвестная ошибка загрузки"
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <label htmlFor="fileInput" className="relative cursor-pointer">
        <div className="flex justify-center items-center text-[50px] border-2 h-[60px] w-[60px] rounded-full bg-white">
          +
        </div>
        <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center text-sm">
          +
        </div>
      </label>

      <input
        type="file"
        id="fileInput"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

<div className="">
  <p className="mt-2 text-[8px] font-bold">Ваша история</p>

      {/* Кнопка отправки */}
		{
			image&&
  <button
        onClick={handleSubmit}
        disabled={!image || isUploading}
        className={`mt-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          image && !isUploading
            ? "bg-blue-500 hover:bg-blue-600 text-white"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        {isUploading ? "Загрузка..." : "Отправить"}
      </button>
		}
    

      {uploadError && (
        <p className="text-red-500 text-xs mt-2">{uploadError}</p>
      )}

      {image && (
        <div className="mt-4 w-24 h-24 relative">
          <img
            src={image}
            alt="Превью истории"
            className="w-full h-full object-cover rounded-lg border"
          />
        </div>
      )}
</div>
    
    </div>
  );
}
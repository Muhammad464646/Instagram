"use client";
import axiosRequest from '@/lib/axiosRequest'
import { useState } from "react";

export default function AvatarUploader() {
  const [image, setImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [postId, setPostId] = useState(localStorage.getItem('postId') || 161);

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
      if (!fileInput?.files[0]) throw new Error("Файл не выбран");

      const formData = new FormData();
      formData.append("Image", fileInput.files[0]);

      const response = await axiosRequest.post(
        `http://37.27.29.18:8003/Story/AddStories?PostId=${postId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200) {
        alert("История успешно загружена!");
        setImage(null);
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Ошибка при загрузке:", error);
      setUploadError(
        error.response?.data?.message || error.message || "Неизвестная ошибка загрузки"
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center ">
      {/* Кнопка выбора файла */}
      <label htmlFor="fileInput" className="relative cursor-pointer">
        <div className="flex justify-center items-center text-[50px] border-2 h-[60px] w-[60px] rounded-full bg-white dark:bg-gray-800">
          +
        </div>
        <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 flex items-center justify-center text-sm">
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

      {/* Модалка превью */}
      {image && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-gray-900 p-4 w-[300px] max-w-[90vw] flex flex-col items-center relative rounded-lg">
            <p className="text-sm font-bold mb-2 text-gray-800 dark:text-gray-200">Ваша история</p>

            <div className="w-full h-[200px] mb-3">
              <img
                src={image}
                alt="Превью истории"
                className="w-full h-full object-cover rounded-lg border border-gray-300 dark:border-gray-700"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={isUploading}
              className={`w-full mt-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !isUploading
                  ? "bg-blue-500 hover:bg-blue-600 text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {isUploading ? "Загрузка..." : "Отправить"}
            </button>

            {uploadError && (
              <p className="text-red-500 text-xs mt-2 text-center">{uploadError}</p>
            )}

            {/* Кнопка закрытия модалки */}
            <button
              onClick={() => setImage(null)}
              className="absolute top-2 right-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100 text-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

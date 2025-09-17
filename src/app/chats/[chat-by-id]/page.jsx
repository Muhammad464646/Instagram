"use client";
import InstaAudio from "@/components/pages/chats/audio";
import { useChatStore } from "@/store/pages/chat/pages/chat-by-id/chatbyid";
import { useEffect, useState } from "react";
import { Smile, Image as ImageIcon, Send, Mic } from "lucide-react";
import InstagramImage from "@/components/pages/chats/InstagramImage";
import InstagramVideo from "@/components/pages/chats/InstagramVideo";

export default function ChatById({ params }) {
  const {
    chatById,
    getChatById,
    sendMessage,
    loading,
    error,
    profile,
    getProfile,
  } = useChatStore();

  // ✅ 1. Аввал ҳама useState-ҳоро эълон кунед
  const chatId = params["chat-by-id"];
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null); // ⬅️ Инро аввал гузоред!

  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);

  // ✅ 2. Акнун функсияҳои сабти садо метавонанд setFile-ро истифода баранд
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: "audio/webm" });
        const audioFile = new File([audioBlob], "voice-message.webm", {
          type: "audio/webm",
        });
        setFile(audioFile);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Не удалось получить доступ к микрофону.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  function renderMessage(el) {
    const baseUrl = "http://37.27.29.18:8003/images/";
    const fileName = el.file || el.messageText;
    if (!fileName) return null;

    const lower = fileName.toLowerCase();

    if (
      lower.endsWith(".jpg") ||
      lower.endsWith(".png") ||
      lower.endsWith(".webp") ||
      lower.endsWith(".svg")
    ) {
      return <InstagramImage src={baseUrl + fileName} />;
    }

    if (lower.endsWith(".mp4")) {
      return <InstagramVideo src={baseUrl + fileName} />;
    }

    if (
      lower.endsWith(".mp3") ||
      lower.endsWith(".wav") ||
      lower.endsWith(".webm")
    ) {
      return <InstaAudio src={baseUrl + fileName} />;
    }

    return (
      <p className="bg-gray-200 p-2 rounded-lg max-w-xs break-words">
        {fileName}
      </p>
    );
  }

  useEffect(() => {
    if (chatId) {
      getChatById(chatId);
      getProfile();
    }
  }, [chatId, getChatById, getProfile]);

  const handleSend = async () => {
    if (!message && !file) return;

    await sendMessage({
      chatId,
      messageText: message,
      file,
    });

    setMessage("");
    setFile(null);
    getChatById();
    window.location.href = `/chats/${params["chat-by-id"]}`;
  };

  if (loading) return <p>Loading chat...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="w-full">
      <h1>
        {chatById
          ? Array.from(
              new Set(
                chatById
                  .map((msg) => msg.userName)
                  .filter((name) => name !== profile?.userName)
              )
            ).join(", ")
          : "Unknown"}
      </h1>

      <div className="max-h-[85vh] overflow-y-auto">
        {chatById ? (
          <div>
            {chatById
              ?.slice()
              .reverse()
              .map((el, i) => {
                return (
                  <div key={i}>
                    <div className="flex items-end gap-[10px] space-y-2">
                      <img
                        src={`http://37.27.29.18:8003/images/${el.userImage}`}
                        className="w-8 h-8 rounded-full object-cover"
                        alt="Avatar"
                      />

                      {renderMessage(el)}

                      <span className="text-xs text-gray-400">
                        {el.sendMassageDate
                          ? (() => {
                              const date = new Date(el.sendMassageDate);
                              date.setHours(date.getHours() + 2);
                              return date.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              });
                            })()
                          : ""}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        ) : (
          <p>No chat found</p>
        )}
      </div>

      <div className="flex items-center border rounded-full px-3 py-3 shadow-sm bg-white w-full max-w-2xl">
        <button className="text-gray-500 hover:text-gray-700">
          <Smile size={22} />
        </button>

        <input
          type="text"
          placeholder="Write a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 px-3 outline-none bg-transparent text-gray-700 placeholder-gray-400"
        />

        <input
          type="file"
          id="fileInput"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={handleMicClick}
          className={`mr-2 cursor-pointer ${
            isRecording
              ? "text-red-500 animate-pulse"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <Mic size={22} />
        </button>

        <label
          htmlFor="fileInput"
          className="cursor-pointer text-gray-500 hover:text-gray-700"
        >
          <ImageIcon size={22} />
        </label>

        <button
          onClick={handleSend}
          className="ml-2 text-blue-600 hover:text-blue-800"
        >
          <Send size={22} />
        </button>
      </div>
    </div>
  );
}

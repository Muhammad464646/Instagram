// components/MoreMenuModal.jsx
'use client';

import React, { useState, useEffect } from 'react';

const MoreMenuModal = ({ isOpen, onClose }) => {
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [animate, setAnimate] = useState(false); // 👈 для анимации

  // Анимация при открытии
  useEffect(() => {
    if (isOpen) {
      setAnimate(true);
    }
  }, [isOpen]);

  const handleItemClick = (action) => {
    const messages = {
      'Пожаловаться': 'Жалоба принята',
      'Отменить подписку': 'Подписка отменена',
      'Добавить в избранное': 'Сохранено',
      'Перейти к публикации': 'Переход выполнен',
      'Поделиться...': 'Ссылка скопирована',
      'Копировать ссылку': 'Ссылка скопирована',
      'Вставить на сайт': 'Ссылка вставлена',
      'Об аккаунте': 'Информация открыта',
    };

    setMessage(messages[action]);
    setSuccessModalOpen(true);
  };

  const closeAll = () => {
    setSuccessModalOpen(false);
    onClose();
  };

  // Возвращаем null, если модаль закрыт
  if (!isOpen) return null;

  return (
    <>
      {/* Основная модалка — меню */}
      <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div
          className={`bg-white rounded-xl w-[400px] shadow-2xl transition-all duration-300 ease-out ${
            animate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="p-1">
            <button
              onClick={() => handleItemClick('Пожаловаться')}
              className="w-full text-left px-4 py-3 text-red-500 font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              Пожаловаться
            </button>
            <button
              onClick={() => handleItemClick('Отменить подписку')}
              className="w-full text-left px-4 py-3 text-red-500 font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              Отменить подписку
            </button>
            <button
              onClick={() => handleItemClick('Добавить в избранное')}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Добавить в избранное
            </button>
            <button
              onClick={() => handleItemClick('Перейти к публикации')}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Перейти к публикации
            </button>
            <button
              onClick={() => handleItemClick('Поделиться...')}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Поделиться...
            </button>
            <button
              onClick={() => handleItemClick('Копировать ссылку')}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Копировать ссылку
            </button>
            <button
              onClick={() => handleItemClick('Вставить на сайт')}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Вставить на сайт
            </button>
            <button
              onClick={() => handleItemClick('Об аккаунте')}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Об аккаунте
            </button>
            <button
              onClick={onClose}
              className="w-full text-left px-4 py-3 text-gray-700 font-medium text-sm hover:bg-gray-100 transition-colors"
            >
              Отмена
            </button>
          </div>
        </div>
      </div>

      {/* Модалка успеха */}
      {successModalOpen && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div
            className={`bg-white rounded-xl max-w-sm w-full p-6 text-center shadow-2xl transition-all duration-300 ease-out ${
              successModalOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-green-500">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">{message}</h3>
            <p className="text-gray-600 text-sm mb-6">Операция успешно завершена.</p>
            <button
              onClick={closeAll}
              className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MoreMenuModal;
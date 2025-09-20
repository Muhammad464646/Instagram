'use client';

import { Box, Typography } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import {
  PersonOutline,
  NotificationsNone,
  LockOutlined,
  StarOutline,
  Block,
  VisibilityOffOutlined,
  AccountCircle,
  ChatBubbleOutline,
  AlternateEmail,
  CommentOutlined,
  RepeatOutlined,
  DoNotDisturbOnOutlined,
  TextFields,
  VisibilityOff,
  VideoSettingsOutlined,
  FavoriteBorder,
  PaidOutlined,
} from '@mui/icons-material';

const settingsMenu = [
  {
    section: 'Как вы используете Instagram',
    items: [
      { label: 'Редактировать профиль', href: '/setting/profile', icon: <PersonOutline fontSize="small" /> },
      { label: 'Уведомления', href: '/setting/notifications', icon: <NotificationsNone fontSize="small" /> },
    ],
  },
  {
    section: 'Кто может видеть ваш контент',
    items: [
      { label: 'Конфиденциальность аккаунта', href: '/settings/privacy', icon: <LockOutlined fontSize="small" /> },
      { label: 'Близкие друзья', href: '/settings/close-friends', icon: <StarOutline fontSize="small" /> },
      { label: 'Заблокированные', href: '/settings/blocked', icon: <Block fontSize="small" /> },
      { label: 'Скрыть историю', href: '/settings/hide-story', icon: <VisibilityOffOutlined fontSize="small" /> },
    ],
  },
  {
    section: 'Взаимодействие с вами',
    items: [
      { label: 'Сообщения и ответы на истории', href: '/settings/messages-replies', icon: <ChatBubbleOutline fontSize="small" /> },
      { label: 'Метки и упоминания', href: '/settings/tags-mentions', icon: <AlternateEmail fontSize="small" /> },
      { label: 'Комментарии', href: '/settings/comments', icon: <CommentOutlined fontSize="small" /> },
      { label: 'Настройки репостов', href: '/settings/reposts', icon: <RepeatOutlined fontSize="small" /> },
      { label: 'Аккаунты с ограничениями', href: '/settings/restricted', icon: <DoNotDisturbOnOutlined fontSize="small" /> },
      { label: 'Скрытые слова', href: '/settings/hidden-words', icon: <TextFields fontSize="small" /> },
    ],
  },
  {
    section: 'Что вы видите',
    items: [
      { label: 'Скрытые аккаунты', href: '/settings/hidden-accounts', icon: <VisibilityOff fontSize="small" /> },
      { label: 'Настройки контента', href: '/settings/content-settings', icon: <VideoSettingsOutlined fontSize="small" /> },
      { label: 'Число отметок "Нравится" и репостов', href: '/settings/likes-reposts', icon: <FavoriteBorder fontSize="small" /> },
      { label: 'Платные подписки', href: '/settings/paid-subscriptions', icon: <PaidOutlined fontSize="small" /> },
    ],
  },
];

export default function SettingsLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full min-h-screen bg-gray-50">
      {/* Боковое меню */}
      <aside className="w-80 border-r px-6 py-6 bg-white flex flex-col overflow-y-auto">
        {/* Верхняя карточка Meta */}
        <Box
          sx={{
            borderRadius: 3,
            border: '1px solid #e0e0e0',
            p: 3,
            mb: 4,
            fontSize: 13,
            lineHeight: 1.3,
            color: '#444',
          }}
          className="bg-white"
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <AccountCircle fontSize="small" color="primary" />
            <Typography fontWeight={700} variant="body2">Meta</Typography>
          </Box>

          <Typography fontWeight={700} variant="body2" gutterBottom>
            Центр аккаунтов
          </Typography>
          <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 2 }}>
            Управляйте кросс-сервисными функциями и настройками аккаунтов на платформах Meta.
          </Typography>

          <Box sx={{ color: 'text.secondary', fontSize: 13 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, cursor: 'default', opacity: 0.6 }}>
              <PersonOutline fontSize="small" />
              <span>Личная информация</span>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, cursor: 'default', opacity: 0.6 }}>
              <LockOutlined fontSize="small" />
              <span>Пароль и безопасность</span>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, cursor: 'default', opacity: 0.6 }}>
              <StarOutline fontSize="small" />
              <span>Рекламные предпочтения</span>
            </Box>
            <Link href="#" className="text-blue-600 text-xs hover:underline">
              Больше настроек в Центре аккаунтов
            </Link>
          </Box>
        </Box>

        {/* Меню настроек */}
        {settingsMenu.map(({ section, items }) => (
          <Box key={section} sx={{ mb: 4 }}>
            <Typography
              variant="caption"
              sx={{ color: '#777', fontWeight: '600', mb: 1, textTransform: 'none' }}
            >
              {section}
            </Typography>
            <nav className="flex flex-col gap-1">
              {items.map(({ label, href, icon }) => {
                const isActive = pathname === href;
                return (
                  <Link key={href} href={href} passHref>
                    <div
                      className={clsx(
                        'flex items-center gap-3 rounded-md px-3 py-2 cursor-pointer text-sm',
                        isActive
                          ? 'bg-gray-200 font-semibold'
                          : 'hover:bg-gray-100 text-gray-900'
                      )}
                    >
                      {icon}
                      {label}
                    </div>
                  </Link>
                );
              })}
            </nav>
          </Box>
        ))}
      </aside>

      {/* Контент справа */}
      <main className="flex-1 px-10 py-6 overflow-y-auto bg-white">
        {children}
      </main>
    </div>
  );
}

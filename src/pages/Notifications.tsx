import React from 'react';
import { Bell } from 'lucide-react';

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      title: '새로운 캠페인이 등록되었습니다',
      description: '[패션] 브랜드 신상품 프로모션',
      date: '2 시간 전',
      read: false,
    },
    {
      id: 2,
      title: '정산이 완료되었습니다',
      description: '2024년 3월 정산금 280,000원',
      date: '1 일 전',
      read: true,
    },
    {
      id: 3,
      title: '시스템 점검 안내',
      description: '4월 10일 02:00~04:00 시스템 점검 예정',
      date: '3 일 전',
      read: true,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="px-5 py-4 border-b border-zinc-100">
        <h1 className="text-2xl font-black text-zinc-900">공지사항</h1>
      </header>

      {/* Notifications List */}
      <div className="flex-1">
        {notifications.length > 0 ? (
          <div className="divide-y divide-zinc-100">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`px-5 py-4 transition-all ${
                  !notification.read ? 'bg-blue-50' : 'bg-white'
                } hover:bg-zinc-50 active:scale-[0.99]`}
              >
                <div className="flex gap-3">
                  {!notification.read && (
                    <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-bold text-zinc-900 truncate">{notification.title}</h3>
                      <span className="text-xs text-zinc-400 flex-shrink-0">{notification.date}</span>
                    </div>
                    <p className="text-sm text-zinc-600 line-clamp-2">{notification.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-96 text-center">
            <Bell className="w-12 h-12 text-zinc-300 mb-4" />
            <p className="text-zinc-400 font-medium">공지사항이 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
}

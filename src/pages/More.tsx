import React from 'react';
import { User, Settings, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

export default function More() {
  const menuItems = [
    {
      icon: User,
      label: '프로필',
      description: '내 정보 관리',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: Settings,
      label: '설정',
      description: '알림, 개인정보 등',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      icon: HelpCircle,
      label: '도움말',
      description: '자주 묻는 질문',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="px-5 py-4 border-b border-zinc-100">
        <h1 className="text-2xl font-black text-zinc-900">기타</h1>
      </header>

      {/* Menu Items */}
      <div className="flex-1 divide-y divide-zinc-100">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="px-5 py-4 hover:bg-zinc-50 active:scale-[0.99] transition-all cursor-pointer flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.bg}`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-zinc-900">{item.label}</h3>
                <p className="text-xs text-zinc-500">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-zinc-300 flex-shrink-0" />
            </div>
          );
        })}
      </div>

      {/* Logout Button */}
      <div className="px-5 py-6 border-t border-zinc-100">
        <button className="w-full h-11 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold transition-colors flex items-center justify-center gap-2">
          <LogOut className="w-5 h-5" />
          로그아웃
        </button>
      </div>
    </div>
  );
}

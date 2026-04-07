import React from 'react';
import { MessageSquare, Search, MoreHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

const mockChats = [
  { id: 1, name: '유디도소매', lastMsg: '샘플 발송해드렸습니다. 확인 부탁드려요!', time: '오후 2:30', unread: 2, avatar: 'https://picsum.photos/seed/shop1/100/100' },
  { id: 2, name: '픽셀 서포트', lastMsg: '정산 관련 문의 답변 드립니다.', time: '오전 11:15', unread: 0, avatar: 'https://picsum.photos/seed/support/100/100' },
  { id: 3, name: '스타일러샵', lastMsg: '새로운 캠페인이 등록되었습니다.', time: '어제', unread: 0, avatar: 'https://picsum.photos/seed/shop2/100/100' },
];

export default function Chat() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FB]">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-white z-50 px-6 py-5 flex items-center justify-between border-b border-zinc-50">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">채팅</h1>
        <MoreHorizontal className="w-6 h-6 text-zinc-400" />
      </div>

      <div className="p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <Input 
            placeholder="대화방 검색" 
            className="pl-11 h-12 bg-white border-none rounded-2xl text-sm font-medium shadow-sm focus-visible:ring-1 focus-visible:ring-blue-500"
          />
        </div>

        <ScrollArea className="h-[calc(100vh-200px)]">
          <div className="space-y-3">
            {mockChats.map((chat) => (
              <div key={chat.id} className="p-4 bg-white rounded-3xl shadow-sm border border-zinc-50 flex gap-4 hover:shadow-md transition-all cursor-pointer group">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-zinc-50">
                  <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">{chat.name}</h4>
                    <span className="text-[10px] text-zinc-400 font-bold">{chat.time}</span>
                  </div>
                  <p className="text-xs text-zinc-500 truncate font-medium">{chat.lastMsg}</p>
                </div>
                {chat.unread > 0 && (
                  <div className="flex items-center">
                    <div className="w-5 h-5 bg-blue-600 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                      {chat.unread}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Empty State if no chats */}
      {mockChats.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-4">
          <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center">
            <MessageSquare className="w-10 h-10 text-zinc-300" />
          </div>
          <div className="space-y-1">
            <p className="font-bold text-zinc-900">대화 내역이 없습니다.</p>
            <p className="text-xs text-zinc-400 font-medium">업체와 대화를 시작해보세요.</p>
          </div>
        </div>
      )}
    </div>
  );
}

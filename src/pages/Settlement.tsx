import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wallet, History, CreditCard, ExternalLink, CheckCircle2, ChevronLeft, MoreHorizontal, Info, ChevronRight, X } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export default function Settlement() {
  const navigate = useNavigate();
  const settlementData = {
    total: 3000000,
    paid: 850000,
    pending: 300000,
    account: '국민은행 123-456789-01-012 (예금주: 홍길동)',
  };

  const history = [
    { date: '2024.03.28 14:22', name: '피에스 제우스 디자인 화이트 스트라이...', amount: 29000, status: '주문완료', margin: 2900, type: 'order' },
    { date: '2024.03.27 09:15', name: '커버 바스켓 플라스틱 수납바구니 뚜껑 3...', amount: 7900, status: '취소', margin: -790, type: 'cancel' },
    { date: '2024.03.26 18:45', name: '모던 데일리 린넨 셔츠 (네이비)', amount: 45000, status: '주문완료', margin: 4500, type: 'order' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-zinc-50">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">판매 수익</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors">
          <History className="w-6 h-6 text-zinc-900" />
        </button>
      </header>

      <div className="p-5 space-y-8">
        {/* Main Wallet Card - Toss Style */}
        <div className="p-8 bg-zinc-900 rounded-[40px] text-white shadow-2xl shadow-zinc-200 space-y-8 relative overflow-hidden">
          <div className="relative z-10 space-y-1">
            <div className="flex items-center gap-2">
              <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">정산 가능 금액</p>
              <Info className="w-3 h-3 text-zinc-500" />
            </div>
            <div className="flex items-baseline gap-1">
              <p className="text-4xl font-black tracking-tight">{settlementData.total.toLocaleString()}</p>
              <p className="text-xl font-bold text-zinc-400">원</p>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
            <div className="space-y-0.5">
              <p className="text-[10px] font-bold text-zinc-500">지급 완료</p>
              <p className="text-sm font-black text-zinc-200">{settlementData.paid.toLocaleString()}원</p>
            </div>
            <div className="space-y-0.5 text-right">
              <p className="text-[10px] font-bold text-zinc-500">지급 예정</p>
              <p className="text-sm font-black text-blue-400">{settlementData.pending.toLocaleString()}원</p>
            </div>
          </div>

          <Button className="relative z-10 w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg shadow-lg shadow-blue-900/20">
            출금 신청하기
          </Button>

          {/* Decorative elements */}
          <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-5%] w-24 h-24 bg-purple-500/10 rounded-full blur-2xl" />
        </div>

        {/* Account Info */}
        <div className="p-5 bg-zinc-50 rounded-3xl border border-zinc-100 flex items-center justify-between group hover:bg-zinc-100 transition-all cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <CreditCard className="w-5 h-5 text-zinc-400" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] text-zinc-400 font-bold">등록된 정산 계좌</p>
              <p className="text-xs font-black text-zinc-900 truncate max-w-[180px]">{settlementData.account}</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-zinc-300 group-hover:text-zinc-900 transition-colors" />
        </div>

        {/* History Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-black text-zinc-900 text-lg">수익 내역</h3>
            <button className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              전체보기 <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {history.map((item, idx) => (
              <div key={idx} className="p-4 bg-white rounded-3xl border border-zinc-50 shadow-sm hover:shadow-md transition-all group flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0",
                  item.type === 'order' ? "bg-blue-50" : "bg-red-50"
                )}>
                  {item.type === 'order' ? (
                    <CheckCircle2 className="w-6 h-6 text-blue-500" />
                  ) : (
                    <X className="w-6 h-6 text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <p className="text-[10px] text-zinc-400 font-bold">{item.date}</p>
                  <h4 className="font-bold text-zinc-900 text-sm truncate group-hover:text-blue-600 transition-colors">{item.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-xs font-black",
                      item.type === 'order' ? "text-blue-600" : "text-red-600"
                    )}>
                      {item.margin > 0 ? '+' : ''}{item.margin.toLocaleString()}원
                    </span>
                    <span className="text-[10px] text-zinc-300 font-medium">|</span>
                    <span className="text-[10px] text-zinc-400 font-bold">{item.status}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-zinc-200 group-hover:text-zinc-900 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Empty State Illustration Placeholder */}
        {history.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center">
              <Wallet className="w-10 h-10 text-zinc-200" />
            </div>
            <div className="space-y-1">
              <p className="font-black text-zinc-900">수익 내역이 없어요</p>
              <p className="text-xs text-zinc-400 font-medium leading-relaxed">캠페인 활동을 시작하고<br/>첫 수익을 만들어보세요!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

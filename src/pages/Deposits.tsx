import React from 'react';
import { CreditCard, ChevronRight, MoreHorizontal, Info } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Deposits() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FB]">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-white z-50 px-6 py-5 flex items-center justify-between border-b border-zinc-50">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">입금관리</h1>
        <MoreHorizontal className="w-6 h-6 text-zinc-400" />
      </div>

      <div className="p-6 space-y-8">
        {/* Account Info */}
        <div className="p-6 bg-zinc-900 rounded-[32px] text-white shadow-xl shadow-zinc-200 space-y-6">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <p className="text-[11px] font-bold text-zinc-400">등록된 계좌</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-zinc-400 font-medium">국민은행 123-456789-01-012</p>
            <p className="text-xl font-black">홍길동</p>
          </div>
          <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-colors">
            계좌 정보 수정
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-5 bg-white rounded-3xl shadow-sm border border-zinc-50 space-y-1">
            <p className="text-[11px] text-zinc-400 font-bold">기 지급액</p>
            <p className="text-2xl font-black text-zinc-900">850,000원</p>
          </div>
          <div className="p-5 bg-white rounded-3xl shadow-sm border border-zinc-50 space-y-1">
            <p className="text-[11px] text-zinc-400 font-bold">지급 예정</p>
            <p className="text-2xl font-black text-blue-600">300,000원</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="p-5 bg-blue-50/50 rounded-3xl border border-blue-100 flex gap-3">
          <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />
          <p className="text-[11px] text-blue-700 font-bold leading-relaxed">
            매월 15일과 말일에 정산이 진행됩니다.<br/>
            최소 지급 금액은 10,000원 이상입니다.
          </p>
        </div>

        {/* Recent History */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-zinc-900 px-1">최근 입금 내역</h3>
          <div className="space-y-3">
            {[
              { date: '2022.04.30', amount: 450000, status: '입금완료' },
              { date: '2022.04.15', amount: 400000, status: '입금완료' },
            ].map((item, idx) => (
              <Card key={idx} className="p-5 border-none shadow-sm rounded-3xl bg-white flex items-center justify-between group hover:shadow-md transition-all">
                <div className="space-y-1">
                  <p className="text-[11px] text-zinc-400 font-bold">{item.date}</p>
                  <p className="text-lg font-black text-zinc-900">{item.amount.toLocaleString()}원</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">{item.status}</span>
                  <ChevronRight className="w-5 h-5 text-zinc-200 group-hover:text-zinc-400 transition-all" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

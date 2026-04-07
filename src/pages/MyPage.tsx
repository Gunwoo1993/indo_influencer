import React from 'react';
import { Link } from 'react-router-dom';
import { mockProducts } from '@/data/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ChevronRight, Sparkles } from 'lucide-react';

export default function MyPage() {
  // Simulate some applied products
  const ongoingProducts = [mockProducts[0], mockProducts[1], mockProducts[2]];
  const appliedProducts = [mockProducts[3], mockProducts[4]];

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-zinc-50">
        <h1 className="text-xl font-black text-zinc-900 tracking-tight">내 캠페인</h1>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-zinc-400 font-bold">인플루언서</p>
            <p className="text-xs font-black text-zinc-900">김지후님</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-black text-sm border border-blue-100 shadow-sm">
            JH
          </div>
        </div>
      </header>

      <div className="p-5 space-y-8">
        {/* Summary Stats - Toss Style */}
        <div className="bg-zinc-50 rounded-[32px] p-6 flex items-center justify-around border border-zinc-100">
          <div className="text-center space-y-1">
            <p className="text-[11px] text-zinc-400 font-bold">진행중</p>
            <p className="text-2xl font-black text-blue-600">{ongoingProducts.length}</p>
          </div>
          <div className="w-[1px] h-8 bg-zinc-200" />
          <div className="text-center space-y-1">
            <p className="text-[11px] text-zinc-400 font-bold">신청완료</p>
            <p className="text-2xl font-black text-zinc-900">{appliedProducts.length}</p>
          </div>
          <div className="w-[1px] h-8 bg-zinc-200" />
          <div className="text-center space-y-1">
            <p className="text-[11px] text-zinc-400 font-bold">누적수익</p>
            <p className="text-2xl font-black text-zinc-900">1.2M</p>
          </div>
        </div>

        <Tabs defaultValue="ongoing" className="w-full">
          <TabsList className="w-full bg-zinc-100/50 p-1 rounded-2xl h-12 mb-6 border border-zinc-50">
            <TabsTrigger value="ongoing" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm font-black text-xs transition-all">
              진행중
            </TabsTrigger>
            <TabsTrigger value="applied" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm font-black text-xs transition-all">
              신청내역
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ongoing" className="space-y-3 outline-none">
            {ongoingProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`}>
                <div className="p-4 bg-white rounded-3xl border border-zinc-50 shadow-sm hover:shadow-md hover:border-blue-100 transition-all group flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-zinc-50 border border-zinc-100">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded uppercase">Active</span>
                      <span className="text-[9px] text-zinc-400 font-bold">{p.category}</span>
                    </div>
                    <h4 className="font-bold text-zinc-900 text-sm truncate group-hover:text-blue-600 transition-colors">{p.name}</h4>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-zinc-400 font-medium">수수료</span>
                      <span className="text-[11px] font-black text-blue-600">{p.commission.toLocaleString()}원</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-200 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </TabsContent>

          <TabsContent value="applied" className="space-y-3 outline-none">
            {appliedProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`}>
                <div className="p-4 bg-zinc-50/50 rounded-3xl border border-transparent hover:border-zinc-200 transition-all group flex items-center gap-4 opacity-80">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-zinc-100 grayscale">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded uppercase">Pending</span>
                      <span className="text-[9px] text-zinc-400 font-bold">{p.category}</span>
                    </div>
                    <h4 className="font-bold text-zinc-900 text-sm truncate">{p.name}</h4>
                    <p className="text-[11px] text-zinc-400 font-medium">신청일: 2024.03.28</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-200" />
                </div>
              </Link>
            ))}
          </TabsContent>
        </Tabs>

        {/* Empty State Illustration Placeholder */}
        {ongoingProducts.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-zinc-200" />
            </div>
            <div className="space-y-1">
              <p className="font-black text-zinc-900">진행중인 캠페인이 없어요</p>
              <p className="text-xs text-zinc-400 font-medium leading-relaxed">새로운 캠페인에 참여하고<br/>수익을 만들어보세요!</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 rounded-2xl font-black px-8 h-12 shadow-lg shadow-blue-100">
              캠페인 보러가기
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

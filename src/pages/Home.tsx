import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProducts, categories, banners } from '@/data/mockData';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Search, Bell, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export default function Home() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [sortBy, setSortBy] = useState<'popular' | 'commission' | 'new'>('popular');

  const filteredProducts = selectedCategory === '전체' 
    ? mockProducts 
    : mockProducts.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'commission') return b.commission - a.commission;
    if (sortBy === 'new') return new Date(b.duration).getTime() - new Date(a.duration).getTime();
    return 0; // popular (기본 순서)
  });

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur-xl px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-2xl font-black text-blue-600 tracking-tighter">BlueMarket</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative">
            <Bell className="w-6 h-6 text-zinc-900" />
          </button>
          <Menu className="w-6 h-6 text-zinc-900" />
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-5 py-3">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-blue-500 transition-colors" />
          <Input 
            placeholder="상품명/캠페인 명으로 검색해보세요." 
            className="pl-10 h-11 bg-zinc-100 border-none rounded-2xl focus-visible:ring-2 focus-visible:ring-blue-500/20 transition-all text-sm font-medium"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-5 py-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-2 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold transition-all flex-shrink-0",
                  selectedCategory === cat 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="hidden" />
        </ScrollArea>
      </div>

      {/* BlueMarket 소식 - Simple Banner Strip */}
      <div className="px-5 py-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">BlueMarket 소식</p>
            <h2 className="mt-1 text-xl font-black text-slate-950">광고 배너를 한눈에 확인하세요</h2>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
            AD
          </span>
        </div>

        <div className="-mx-5 overflow-x-auto pb-3">
          <div className="flex gap-3 px-5">
            {banners.slice(0, 3).map((banner) => (
              <div
                key={banner.id}
                className="min-w-[240px] flex-shrink-0 rounded-[1.75rem] border border-slate-200/80 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-700">
                        {banner.label}
                      </span>
                      {banner.badge ? (
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-700">
                          {banner.badge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-950 leading-snug truncate">
                      {banner.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-3">
                      {banner.subtitle}
                    </p>
                  </div>
                  <div className="h-20 w-20 overflow-hidden rounded-3xl bg-slate-100">
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign List */}
      <div className="px-5 py-6 space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-zinc-900">캠페인 리스트</h3>
          </div>

          <div className="flex gap-2">
            {[
              { value: 'popular' as const, label: '인기순' },
              { value: 'commission' as const, label: '커미션순' },
              { value: 'new' as const, label: '신규순' },
            ].map((sort) => (
              <button
                key={sort.value}
                onClick={() => setSortBy(sort.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold transition-all flex-1 whitespace-nowrap",
                  sortBy === sort.value
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-white text-zinc-600 border border-zinc-200"
                )}
              >
                {sort.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {sortedProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => navigate(`/product/${product.id}`)}
              className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-zinc-50 transition-all active:scale-95 cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                    {product.category}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">D-12</span>
                </div>
                <h4 className="text-sm font-bold text-zinc-900 truncate tracking-tight">
                  {product.name}
                </h4>
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-zinc-900">{product.price.toLocaleString()}원</span>
                  <span className="text-xs font-bold text-blue-600">{product.commission.toLocaleString()}원</span>
                </div>

                {/* Participating Influencers */}
                <div className="flex items-center gap-1">
                  <div className="flex -space-x-2">
                    {product.participatingInfluencers.slice(0, 4).map((influencer) => (
                      <div
                        key={influencer.id}
                        className="w-6 h-6 rounded-full border-2 border-white overflow-hidden flex-shrink-0"
                      >
                        <img
                          src={influencer.avatar}
                          alt={influencer.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  {product.participatingInfluencers.length > 4 && (
                    <span className="text-xs font-bold text-zinc-600 ml-1">
                      +{product.participatingInfluencers.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Wallet, Bell, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: '홈', color: 'text-blue-500', bg: 'bg-blue-50' },
    { path: '/settlement', icon: Wallet, label: '판매수익', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { path: '/notifications', icon: Bell, label: '공지사항', color: 'text-orange-500', bg: 'bg-orange-50' },
    { path: '/more', icon: MoreHorizontal, label: '기타', color: 'text-pink-500', bg: 'bg-pink-50' },
  ];

  return (
    <div className="min-h-screen bg-[#F2F4F7] font-sans text-zinc-900 pb-20">
      {/* Mobile-only container */}
      <div className="max-w-[480px] mx-auto bg-white min-h-screen shadow-xl relative">
        {/* Main Content */}
        <main className="pb-4">
          {children}
        </main>

        {/* Bottom Nav - Toss/Traveloka Style */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] h-18 bg-white/90 backdrop-blur-xl border-t border-zinc-100 flex items-center justify-around px-2 z-[100] pb-safe">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all duration-300 flex-1 py-2 relative",
                  isActive ? "scale-110" : "opacity-60 grayscale-[0.5]"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300",
                  isActive ? cn(item.bg, "shadow-sm") : "bg-transparent"
                )}>
                  <item.icon className={cn("w-6 h-6", isActive ? item.color : "text-zinc-400")} />
                </div>
                <span className={cn(
                  "text-[10px] font-bold tracking-tight transition-colors",
                  isActive ? "text-zinc-900" : "text-zinc-400"
                )}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="nav-indicator"
                    className="absolute -top-1 w-1 h-1 bg-zinc-900 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

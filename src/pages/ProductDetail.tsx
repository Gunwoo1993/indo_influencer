import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockProducts } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sparkles, ArrowLeft, CheckCircle2, Loader2, Image as ImageIcon, Copy, Share2, Camera, AlertCircle, Info, X, Clock, Wallet, ChevronRight } from 'lucide-react';
import { generateInfluencerContent } from '@/services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.id === id);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{ imageUrl: string; captions: string[] } | null>(null);
  const [isApplied, setIsApplied] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [isPendingApproval, setIsPendingApproval] = useState(false);
  const [selfieImage, setSelfieImage] = useState<string | null>(null);

  if (!product) return <div className="p-10 text-center font-bold">상품을 찾을 수 없습니다.</div>;

  const handleApplyClick = () => {
    setShowApplyForm(true);
  };

  const handleSelfieUpload = () => {
    setSelfieImage("https://picsum.photos/seed/selfie/400/600");
  };

  const handleFinalSubmit = () => {
    setIsApplied(true);
    setIsPendingApproval(true);
    setShowApplyForm(false);
  };

  const handleGenerateContent = async () => {
    setIsGenerating(true);
    try {
      const content = await generateInfluencerContent(product.name, "인플루언서님");
      setGeneratedContent(content);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* Toss-style Header */}
      <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur-xl px-4 py-3 flex items-center justify-between border-b border-zinc-50">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors">
          <ArrowLeft className="w-6 h-6 text-zinc-900" />
        </button>
        <h1 className="text-base font-bold text-zinc-900">상품 상세</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 transition-colors">
          <Share2 className="w-5 h-5 text-zinc-900" />
        </button>
      </header>

      {/* Product Image - Compact */}
      <div className="w-full aspect-[4/3] bg-zinc-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Product Info - Toss Style */}
      <div className="px-5 py-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              {product.category}
            </span>
            <span className="text-[10px] text-zinc-400 font-medium">D-12 남음</span>
          </div>
          <h2 className="text-xl font-black text-zinc-900 leading-tight">
            {product.name}
          </h2>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-zinc-900">{product.price.toLocaleString()}원</span>
            <span className="text-sm text-zinc-400 font-bold line-through">{(product.price * 1.2).toLocaleString()}원</span>
            <span className="text-sm font-bold text-red-500 ml-auto">20% 할인</span>
          </div>
        </div>

        {/* Commission Card - Toss Style */}
        <div className="p-5 bg-blue-50 rounded-3xl border border-blue-100 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-1">
            <p className="text-[11px] text-blue-600 font-bold">예상 판매 수수료</p>
            <p className="text-2xl font-black text-blue-700">{product.commission.toLocaleString()}원</p>
          </div>
          <div className="relative z-10 text-right">
            <p className="text-[11px] text-blue-400 font-bold">마진율</p>
            <p className="text-lg font-black text-blue-900">10%</p>
          </div>
          <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
            <Wallet className="w-20 h-20 text-blue-600" />
          </div>
        </div>

        {/* Campaign Info */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-zinc-900">캠페인 정보</h3>
            <button className="text-[11px] font-bold text-zinc-400 flex items-center gap-0.5">
              상세보기 <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="p-4 bg-zinc-50 rounded-2xl space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Sparkles className="w-4 h-4 text-purple-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">AI 콘텐츠 지원</p>
                <p className="text-[11px] text-zinc-500 font-medium leading-relaxed">셀피 한 장으로 AI가 고퀄리티 홍보 이미지를 생성해드려요.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Clock className="w-4 h-4 text-orange-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">빠른 승인</p>
                <p className="text-[11px] text-zinc-500 font-medium leading-relaxed">영업시간 기준 3시간 내로 빠르게 승인 처리됩니다.</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-zinc-50" />

        {/* AI Content Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-bold text-zinc-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-500" />
                AI 홍보 콘텐츠
              </h3>
              <p className="text-[11px] text-zinc-400 font-medium">상품을 구매하지 않아도 AI가 이미지를 만듭니다.</p>
            </div>
          </div>

          {!isApplied ? (
            <div className="p-10 border-2 border-dashed border-zinc-100 rounded-[32px] flex flex-col items-center justify-center text-center space-y-4 bg-zinc-50/30">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                <ImageIcon className="w-8 h-8 text-zinc-200" />
              </div>
              <p className="text-sm text-zinc-400 font-bold leading-relaxed">캠페인을 신청하면<br/>AI 콘텐츠를 생성할 수 있습니다.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {isPendingApproval ? (
                <div className="p-8 bg-zinc-900 rounded-[32px] space-y-5 text-center relative overflow-hidden">
                  <div className="relative z-10 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-md">
                    <Clock className="w-7 h-7 text-white animate-pulse" />
                  </div>
                  <div className="relative z-10 space-y-2">
                    <p className="text-lg font-black text-white">승인 대기 중</p>
                    <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                      업로드하신 셀피가 안전하게 저장되었습니다.<br/>
                      영업시간 기준 3시간 내로 승인 처리됩니다.
                    </p>
                  </div>
                  <Button 
                    className="relative z-10 w-full bg-white text-zinc-900 hover:bg-zinc-100 font-black rounded-2xl h-12"
                    onClick={() => setIsPendingApproval(false)}
                  >
                    승인 시뮬레이션 (데모)
                  </Button>
                  <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-blue-500/20 rounded-full blur-2xl" />
                </div>
              ) : (
                <div className="space-y-6">
                  {!generatedContent && !isGenerating && (
                    <button 
                      onClick={handleGenerateContent}
                      className="w-full py-14 border-2 border-dashed border-blue-200 bg-blue-50/20 hover:bg-blue-50 rounded-[32px] flex flex-col items-center justify-center gap-4 transition-all group"
                    >
                      <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Sparkles className="w-8 h-8 text-blue-500" />
                      </div>
                      <div className="text-center">
                        <span className="block font-black text-blue-600 text-lg">AI 콘텐츠 생성하기</span>
                        <span className="text-[11px] text-blue-400 font-bold">인플루언서님의 스타일을 분석합니다</span>
                      </div>
                    </button>
                  )}

                  {isGenerating && (
                    <div className="w-full py-20 bg-zinc-50 rounded-[32px] flex flex-col items-center justify-center gap-5">
                      <div className="relative">
                        <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
                        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-blue-300" />
                      </div>
                      <div className="text-center">
                        <p className="font-black text-zinc-900 text-lg">AI가 콘텐츠를 생성 중입니다</p>
                        <p className="text-xs text-zinc-400 mt-1 font-medium">잠시만 기다려주세요...</p>
                      </div>
                    </div>
                  )}

                  <AnimatePresence>
                    {generatedContent && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-8"
                      >
                        <div className="rounded-[40px] overflow-hidden shadow-2xl shadow-blue-100/50 border-4 border-white">
                          <img 
                            src={generatedContent.imageUrl} 
                            alt="AI Generated Content" 
                            className="w-full aspect-square object-cover"
                          />
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-black text-xs text-zinc-400 uppercase tracking-widest px-1">추천 홍보 문구</h4>
                          {generatedContent.captions.map((caption, idx) => (
                            <div key={idx} className="group relative p-6 bg-zinc-50 rounded-3xl border border-transparent hover:border-blue-200 hover:bg-white transition-all shadow-sm">
                              <p className="text-sm text-zinc-800 pr-10 font-bold leading-relaxed">{caption}</p>
                              <button className="absolute right-5 top-6 text-zinc-300 hover:text-blue-500 transition-colors">
                                <Copy className="w-5 h-5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full h-16 bg-blue-600 hover:bg-blue-700 rounded-[24px] font-black text-lg shadow-xl shadow-blue-200">
                          콘텐츠 다운로드
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Apply Form Modal - Toss Style */}
      <AnimatePresence>
        {showApplyForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-end justify-center"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-[480px] bg-white rounded-t-[40px] overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-zinc-900 tracking-tight">캠페인 신청</h3>
                  <button onClick={() => setShowApplyForm(false)} className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-100">
                    <X className="w-6 h-6 text-zinc-500" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-lg font-black text-zinc-900">셀피 업로드</p>
                    <p className="text-sm text-zinc-400 font-medium leading-relaxed">
                      AI가 제품을 들고 있는 자연스러운 이미지를 생성하기 위해<br/>
                      얼굴이 잘 보이는 정면 사진이 필요합니다.
                    </p>
                  </div>

                  {!selfieImage ? (
                    <button 
                      onClick={handleSelfieUpload}
                      className="w-full aspect-[4/3] border-2 border-dashed border-zinc-100 rounded-[32px] flex flex-col items-center justify-center gap-4 bg-zinc-50 hover:bg-zinc-100 transition-all group"
                    >
                      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Camera className="w-8 h-8 text-zinc-300" />
                      </div>
                      <span className="text-sm font-black text-zinc-400">사진 촬영 또는 업로드</span>
                    </button>
                  ) : (
                    <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden shadow-lg group">
                      <img src={selfieImage} alt="Selfie" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => setSelfieImage(null)}
                        className="absolute top-5 right-5 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-md"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4 p-6 bg-red-50 rounded-3xl border border-red-100">
                  <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm font-black">꼭 읽어주세요</span>
                  </div>
                  <ul className="space-y-3">
                    <li className="text-xs text-red-700 font-bold leading-relaxed flex gap-2">
                      <span className="text-red-300">•</span>
                      AI 이미지를 제공받은 후 포스팅을 하지 않을 경우, 저작권이 소멸되며 사용이 금지됩니다.
                    </li>
                    <li className="text-xs text-red-700 font-bold leading-relaxed flex gap-2">
                      <span className="text-red-300">•</span>
                      미포스팅 사례가 반복될 경우 서비스 이용이 영구 정지될 수 있습니다.
                    </li>
                  </ul>
                </div>

                <Button 
                  disabled={!selfieImage}
                  onClick={handleFinalSubmit}
                  className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-[24px] font-black text-lg shadow-xl shadow-blue-200 disabled:bg-zinc-200 disabled:shadow-none"
                >
                  업로드 및 신청하기
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Action - Toss Style */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-5 bg-white/80 backdrop-blur-xl border-t border-zinc-50 z-[100]">
        <div className="flex gap-3">
          <button className="w-16 h-16 rounded-2xl border border-zinc-100 flex items-center justify-center text-zinc-400 hover:bg-zinc-50 transition-colors">
            <Share2 className="w-7 h-7" />
          </button>
          {!isApplied ? (
            <Button 
              onClick={handleApplyClick}
              className="flex-1 h-16 bg-zinc-900 hover:bg-zinc-800 text-white rounded-2xl font-black text-lg shadow-lg shadow-zinc-200"
            >
              캠페인 신청하기
            </Button>
          ) : (
            <Button 
              className="flex-1 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg shadow-lg shadow-blue-200"
            >
              신청 완료
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

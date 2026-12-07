import { useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  CheckCircle2,
  Heart,
  LocateFixed,
  PlugZap,
  Share2,
  Sparkles,
} from 'lucide-react';
import type { SpotItem } from '../types/inha';

interface Screen3DetailProps {
  spot: SpotItem;
  onBack: () => void;
  onToggleSave: (spotId: string) => void;
  onCheckInSuccess: (spot: SpotItem, photoUrl: string) => void;
}

export function Screen3Detail({ spot, onBack, onToggleSave, onCheckInSuccess }: Screen3DetailProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [toastText, setToastText] = useState<string | null>(null);
  const [checkedInNow, setCheckedInNow] = useState(false);
  const [isProcessingCheckIn, setIsProcessingCheckIn] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const gallery = spot.galleryImages.length > 0 ? spot.galleryImages : [{ url: spot.heroImage, caption: spot.title }];
  const currentPhoto = gallery[activePhotoIndex] ?? gallery[0];

  function showToast(msg: string) {
    setToastText(msg);
    window.setTimeout(() => setToastText(null), 2400);
  }

  function handleShare() {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(`https://inhapick.itc.ac.kr/spots/${spot.id}`).catch(() => {});
    }
    showToast('학우들에게 공유할 스팟 링크가 복사되었어요!');
  }

  function triggerQuickCheckIn(customPhotoUrl?: string) {
    if (isProcessingCheckIn || checkedInNow) return;
    setIsProcessingCheckIn(true);
    window.setTimeout(() => {
      setIsProcessingCheckIn(false);
      setCheckedInNow(true);
      onCheckInSuccess(spot, customPhotoUrl || currentPhoto.url);
      showToast('얼굴·영수증 자동 블러 완료! 실방문 체크인 +15P 적립');
    }, 550);
  }

  function handleAlbumFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    triggerQuickCheckIn(objectUrl);
  }

  const thumbnails = gallery.slice(1, 4).length === 3 ? gallery.slice(1, 4) : gallery.slice(0, 3);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F6F8FC] pb-6 relative">
      {/* Toast Feedback */}
      {toastText && (
        <div className="sticky top-3 mx-4 z-40 -mb-10 flex items-center justify-center pointer-events-none">
          <div className="bg-[#0F172A]/90 backdrop-blur-md text-white text-[12px] font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B4A]" />
            <span>{toastText}</span>
          </div>
        </div>
      )}

      {/* Hero Photo */}
      <div className="relative h-64 bg-[#E2E8F0] overflow-hidden">
        <img
          src={currentPhoto.url}
          alt={currentPhoto.caption}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-opacity duration-200"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />

        {/* Top Overlay Actions */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="뒤로 가기"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-[#0F172A] shadow-md hover:bg-white cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="스팟 찜하기"
              onClick={() => {
                onToggleSave(spot.id);
                showToast(spot.isSaved ? '찜한 스팟에서 해제했어요' : '내 방문 지도에 찜한 스팟으로 저장했어요!');
              }}
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-[#0F172A] shadow-md hover:bg-white cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${spot.isSaved ? 'text-[#FF4E26] fill-[#FF4E26]' : 'text-[#0F172A]'}`}
              />
            </button>
            <button
              type="button"
              aria-label="공유하기"
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-[#0F172A] shadow-md hover:bg-white cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom-Right Photozone Caption */}
        <div className="absolute bottom-4 right-4 bg-[#0F172A]/85 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-[11px] font-bold">
          {currentPhoto.caption}
        </div>
      </div>

      {/* Content Container */}
      <div className="px-4 -mt-3 relative z-10 space-y-4">
        {/* Main Spot Info Card */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <h1 className="text-[19px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-2">
            {spot.title}
          </h1>

          <div className="inline-flex items-center gap-1.5 bg-[#EEF0FF] text-[#4338CA] px-3 py-1 rounded-full text-[11px] font-extrabold mb-3">
            <BadgeCheck className="w-3.5 h-3.5 text-[#5046E5]" />
            <span>항공운항·컴공 학우 {spot.verifiedCount}명 실방문 인증</span>
          </div>

          <div className="flex items-start gap-2 bg-[#FFF1EB] rounded-xl px-3.5 py-2.5">
            <span className="w-2 h-2 rounded-full bg-[#FF4E26] shrink-0 mt-1.5" />
            <p className="text-[12px] font-bold text-[#9A3412] leading-snug">
              {spot.liveSeatStatus}
            </p>
          </div>
        </div>

        {/* Representative Menu & Seat Spec */}
        <div>
          <h2 className="text-[14px] font-extrabold text-[#0F172A] mb-2.5">대표 메뉴 · 좌석 스펙</h2>
          <div className="grid grid-cols-2 gap-2.5 mb-2.5">
            {spot.menus.slice(0, 2).map((menu) => (
              <div
                key={menu.name}
                className="bg-white rounded-xl border border-[#E5E9F2] px-3.5 py-3 shadow-2xs"
              >
                <p className="text-[12px] font-medium text-[#64748B] mb-0.5">{menu.name}</p>
                <p className="text-[16px] font-extrabold text-[#0F172A] tabular-nums">
                  {menu.priceKrw.toLocaleString('ko-KR')}원
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#E5E9F2] px-3.5 py-2.5 flex items-center gap-2">
            <PlugZap className="w-4 h-4 text-[#5046E5] shrink-0" />
            <span className="text-[12px] font-bold text-[#1E293B]">{spot.seatSpec}</span>
          </div>
        </div>

        {/* 3-Column Photo Thumbnails */}
        <div className="grid grid-cols-3 gap-2.5">
          {thumbnails.map((item, idx) => {
            const realIndex = gallery.findIndex((g) => g.url === item.url && g.caption === item.caption);
            const targetIdx = realIndex >= 0 ? realIndex : idx;
            const isSelected = activePhotoIndex === targetIdx;
            return (
              <button
                key={`${item.caption}-${idx}`}
                type="button"
                onClick={() => setActivePhotoIndex(targetIdx)}
                className={`relative aspect-square rounded-2xl overflow-hidden bg-white border-2 transition-all cursor-pointer ${
                  isSelected ? 'border-[#5046E5] shadow-md' : 'border-[#E5E9F2] hover:border-[#CBD5E1]'
                }`}
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>

        {/* Student Tip Box */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-3.5">
          <p className="text-[11px] font-bold text-[#5046E5] mb-1">재학생 한 줄 꿀팁 · {spot.address}</p>
          <p className="text-[13px] text-[#334155] leading-relaxed font-medium">{spot.tips}</p>
        </div>

        {/* GPS Check-in Card (Coral-Orange Border) */}
        <div className="bg-white rounded-2xl border-[1.5px] border-[#FF5A36] p-4 shadow-[0_4px_14px_rgba(255,90,54,0.1)]">
          <div className="inline-flex items-center gap-1.5 bg-[#FFF1EB] text-[#C2410C] px-3 py-1 rounded-full text-[11px] font-extrabold mb-2.5">
            <LocateFixed className="w-3.5 h-3.5 text-[#FF4E26]" />
            <span>GPS 반경 50m 확인됨 · 오늘 체크인 +15P (한정 배지)</span>
          </div>

          <p className="text-[12px] text-[#475569] leading-relaxed font-medium mb-3.5">
            얼굴·영수증 자동 블러 처리 · 보정 없이 3초 현장 컷 1장이면 인증 끝
          </p>

          {checkedInNow ? (
            <div className="w-full h-11 rounded-xl bg-[#EEF0FF] text-[#4338CA] text-[13px] font-extrabold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#5046E5]" />
              <span>오늘 실방문 인증 완료! (+15P 적립됨)</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => triggerQuickCheckIn()}
                disabled={isProcessingCheckIn}
                className="h-11 rounded-xl bg-[#FF522B] hover:bg-[#E8431E] active:scale-[0.98] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-70"
              >
                <Camera className="w-4 h-4" />
                <span>{isProcessingCheckIn ? '블러 처리중...' : '카메라 바로 찍기'}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessingCheckIn}
                className="h-11 rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#1E293B] text-[13px] font-bold flex items-center justify-center transition-colors cursor-pointer"
              >
                앨범에서 업로드
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAlbumFileChange}
                className="hidden"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

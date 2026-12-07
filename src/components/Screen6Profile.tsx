import { useState } from 'react';
import { BadgeCheck, ChevronRight, LogOut, Ticket, Umbrella, Utensils, X } from 'lucide-react';
import type { ReviewItem, SpotItem, StudentProfile } from '../types/inha';

interface Screen6ProfileProps {
  profile: StudentProfile;
  spots: SpotItem[];
  reviews: ReviewItem[];
  onSelectSpot: (spotId: string) => void;
  onResetToOnboarding: () => void;
}

export function Screen6Profile({
  profile,
  spots,
  reviews,
  onSelectSpot,
  onResetToOnboarding,
}: Screen6ProfileProps) {
  const [showFullMap, setShowFullMap] = useState(false);
  const [selectedMapSpot, setSelectedMapSpot] = useState<SpotItem | null>(spots[0] ?? null);

  function renderStampIcon(icon: 'ticket' | 'utensil' | 'umbrella') {
    if (icon === 'ticket') return <Ticket className="w-3.5 h-3.5" />;
    if (icon === 'utensil') return <Utensils className="w-3.5 h-3.5" />;
    return <Umbrella className="w-3.5 h-3.5" />;
  }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F6F8FC] px-4 pt-3.5 pb-6 space-y-4 relative">
      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={profile.avatar}
              alt={profile.nickname}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border border-[#E2E8F0] shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[17px] font-extrabold text-[#0F172A] truncate">{profile.nickname}</h1>
                <span className="text-[11px] font-medium text-[#94A3B8] truncate">{profile.email}</span>
              </div>
              <div className="mt-1 inline-flex items-center gap-1 bg-[#EEF0FF] text-[#4338CA] px-2.5 py-1 rounded-full text-[11px] font-extrabold">
                <BadgeCheck className="w-3.5 h-3.5 text-[#5046E5] shrink-0" />
                <span className="truncate">
                  인하공전 {profile.department} {profile.studentYear} 인증됨
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            title="온보딩/인증 화면으로 돌아가기"
            onClick={onResetToOnboarding}
            className="w-8 h-8 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Level Progress */}
        <div>
          <div className="flex items-center justify-between text-[12px] font-extrabold mb-1.5">
            <span className="text-[#1E293B]">
              Lv.{profile.level} {profile.levelTitle}
            </span>
            <span className="text-[#5046E5] tabular-nums">{profile.progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-[#E8ECF5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#5046E5] rounded-full transition-all duration-300"
              style={{ width: `${profile.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3-Column KPI Stat Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-3">
          <p className="text-[11px] font-bold text-[#64748B] mb-1">실방문 인증 지수</p>
          <p className="text-[20px] font-extrabold text-[#5046E5] tabular-nums leading-tight">
            {profile.visitIndexPercent}%
          </p>
          <p className="text-[10.5px] font-medium text-[#64748B] mt-1 leading-tight">GPS·현장사진 기반</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-3">
          <p className="text-[11px] font-bold text-[#64748B] mb-1">체크인 스팟</p>
          <p className="text-[20px] font-extrabold text-[#0F172A] tabular-nums leading-tight">
            {profile.checkinCount}곳
          </p>
          <p className="text-[10.5px] font-medium text-[#64748B] mt-1 leading-tight">후문 · 동인천</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-3">
          <p className="text-[11px] font-bold text-[#64748B] mb-1">도움이 됐어요</p>
          <p className="text-[20px] font-extrabold text-[#0F172A] tabular-nums leading-tight">
            {profile.helpfulCount}회
          </p>
          <p className="text-[10.5px] font-medium text-[#64748B] mt-1 leading-tight">학우 추천</p>
        </div>
      </div>

      {/* My Visit Map Card */}
      <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] font-extrabold text-[#0F172A]">내 방문 지도</h2>
          <button
            type="button"
            onClick={() => setShowFullMap(true)}
            className="inline-flex items-center gap-0.5 text-[12px] font-bold text-[#5046E5] hover:text-[#4338CA] cursor-pointer"
          >
            <span>전체 지도 보기</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Stylized Interactive Local Map */}
        <div className="relative h-36 rounded-2xl bg-[#F4F7FB] border border-[#E5E9F2] overflow-hidden mb-3">
          <svg viewBox="0 0 320 144" className="w-full h-full">
            {/* Subtle Map Streets */}
            <line x1="16" y1="92" x2="306" y2="34" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
            <line x1="68" y1="14" x2="96" y2="128" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="212" y1="18" x2="236" y2="122" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
          </svg>

          <span className="absolute top-3 left-4 text-[10.5px] font-bold text-[#64748B]">
            중구 동인천 · 신포동
          </span>
          <span className="absolute bottom-3 right-4 text-[10.5px] font-bold text-[#64748B]">
            미추홀구 인하대 후문
          </span>

          {/* Interactive Map Pins */}
          {[
            { x: 24, y: 45, visited: true, spotId: 'spot-mirim-theater' },
            { x: 31, y: 39, visited: true, spotId: 'spot-mirim-theater' },
            { x: 37, y: 54, visited: true, spotId: 'spot-boardgame-kalguksu' },
            { x: 20, y: 65, visited: false, spotId: 'spot-mirim-theater' },
            { x: 46, y: 34, visited: false, spotId: 'spot-boardgame-kalguksu' },
            { x: 52, y: 61, visited: false, spotId: 'spot-boardgame-kalguksu' },
            { x: 65, y: 68, visited: true, spotId: 'spot-honbab-donkatsu' },
            { x: 70, y: 51, visited: true, spotId: 'spot-roastery-michu', large: true },
            { x: 77, y: 62, visited: true, spotId: 'spot-honbab-donkatsu' },
            { x: 83, y: 44, visited: true, spotId: 'spot-roastery-michu' },
            { x: 86, y: 29, visited: false, spotId: 'spot-roastery-michu' },
          ].map((pin, idx) => (
            <button
              key={idx}
              type="button"
              aria-label="방문 스팟 핀"
              onClick={() => onSelectSpot(pin.spotId)}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform hover:scale-125 cursor-pointer ${
                pin.large ? 'w-4 h-4' : 'w-2.5 h-2.5'
              } ${pin.visited ? 'bg-[#FF522B]' : 'bg-[#5046E5]'}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-4 text-[12px] font-bold text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF522B]" />
            실방문 완료 {profile.visitedCount}개
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5046E5]" />
            찜한 스팟 {profile.savedCount}개
          </span>
        </div>
      </div>

      {/* Local Stamps */}
      <div>
        <h2 className="text-[15px] font-extrabold text-[#0F172A] mb-2.5">획득한 로컬 스탬프</h2>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {profile.stamps.map((stamp) => (
            <span
              key={stamp.id}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-extrabold whitespace-nowrap shrink-0 ${
                stamp.tone === 'peach'
                  ? 'bg-[#FFEBE3] text-[#9A3412]'
                  : 'bg-[#EEF0FF] text-[#4338CA]'
              }`}
            >
              {renderStampIcon(stamp.icon)}
              <span>{stamp.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Recent Real-Visit Reviews */}
      <div>
        <h2 className="text-[15px] font-extrabold text-[#0F172A] mb-2.5">최근 실방문 리뷰</h2>
        <div className="space-y-2.5">
          {reviews.map((rev) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => onSelectSpot(rev.spotId)}
              className="w-full text-left bg-white rounded-2xl border border-[#E5E9F2] hover:border-[#C7D2FE] p-3 flex items-center gap-3 transition-all cursor-pointer"
            >
              <img
                src={rev.image}
                alt={rev.spotName}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#F1F5F9]"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded-full bg-[#EEF0FF] text-[#5046E5] text-[10.5px] font-extrabold">
                    실방문 인증됨
                  </span>
                  <span className="text-[13px] font-extrabold text-[#9A3412] tabular-nums">
                    {rev.priceKrw.toLocaleString('ko-KR')}원
                  </span>
                </div>
                <p className="text-[13px] font-bold text-[#1E293B] truncate">{rev.comment}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full Map Overlay Modal */}
      {showFullMap && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-[360px] bg-white rounded-3xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[15px] font-extrabold text-[#0F172A]">미추홀구 · 동인천 전체 방문 지도</h3>
              <button
                type="button"
                onClick={() => setShowFullMap(false)}
                className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-56 rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] overflow-hidden mb-3">
              <svg viewBox="0 0 320 224" className="w-full h-full">
                <line x1="20" y1="150" x2="300" y2="54" stroke="#DCE3EE" strokeWidth="5" strokeLinecap="round" />
                <line x1="75" y1="16" x2="108" y2="206" stroke="#DCE3EE" strokeWidth="4" strokeLinecap="round" />
                <line x1="215" y1="20" x2="245" y2="206" stroke="#DCE3EE" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="absolute top-3 left-3 text-[11px] font-bold text-[#64748B]">중구 동인천 · 신포동</span>
              <span className="absolute bottom-3 right-3 text-[11px] font-bold text-[#64748B]">미추홀구 인하대 후문</span>

              {spots.map((s) => {
                const isPicked = selectedMapSpot?.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedMapSpot(s)}
                    style={{ left: `${s.mapCoords.x}%`, top: `${s.mapCoords.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-full text-[10px] font-extrabold shadow-md transition-transform cursor-pointer ${
                      isPicked
                        ? 'bg-[#0F172A] text-white scale-110 z-10'
                        : s.isVisited
                        ? 'bg-[#FF522B] text-white'
                        : 'bg-[#5046E5] text-white'
                    }`}
                  >
                    {s.shortName}
                  </button>
                );
              })}
            </div>

            {selectedMapSpot && (
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-extrabold text-[#0F172A] truncate">{selectedMapSpot.title}</p>
                  <p className="text-[11px] text-[#64748B] truncate">{selectedMapSpot.address}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowFullMap(false);
                    onSelectSpot(selectedMapSpot.id);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#5046E5] text-white text-[12px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  상세 보기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

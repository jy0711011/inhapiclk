import { useMemo, useState } from 'react';
import { BadgeCheck, Bell, ChevronDown, MapPin, Search, X } from 'lucide-react';
import { CAMPUS_AREAS, HOME_CATEGORIES, INITIAL_FEED_CARD_SUMMARIES } from '../data/mockData';
import type { SpotItem } from '../types/inha';

interface Screen2HomeProps {
  spots: SpotItem[];
  selectedInterests: string[];
  onSelectSpot: (spotId: string) => void;
}

export function Screen2Home({ spots, selectedInterests, onSelectSpot }: Screen2HomeProps) {
  const [selectedArea, setSelectedArea] = useState(CAMPUS_AREAS[0]);
  const [areaOpen, setAreaOpen] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [hasUnreadAlert, setHasUnreadAlert] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('전체');

  const filteredSpots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return spots.filter((spot) => {
      const matchesCategory =
        activeCategory === '전체' ||
        spot.filterCategory === activeCategory ||
        spot.categoryBadge.includes(activeCategory) ||
        (activeCategory === '조용한 작업 카페' && spot.tags.some((t) => t.includes('작업 카페')));

      const matchesArea =
        selectedArea === CAMPUS_AREAS[0] ||
        (selectedArea.includes('도서관') && (spot.area === '도서관 앞·학생회관' || spot.area === '인하대 후문')) ||
        (selectedArea.includes('동인천') && spot.area === '동인천·신포동') ||
        (selectedArea.includes('인하문화의거리') && (spot.area === '인하문화의거리' || spot.area === '인하대 후문'));

      const matchesQuery =
        !q ||
        spot.title.toLowerCase().includes(q) ||
        spot.shortName.toLowerCase().includes(q) ||
        spot.tips.toLowerCase().includes(q) ||
        spot.tags.some((t) => t.toLowerCase().includes(q)) ||
        spot.menus.some((m) => m.name.toLowerCase().includes(q));

      return matchesCategory && matchesArea && matchesQuery;
    });
  }, [spots, activeCategory, selectedArea, searchQuery]);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F6F8FC] pb-4 relative">
      {/* Top Area Header */}
      <div className="sticky top-0 z-20 bg-[#F6F8FC]/95 backdrop-blur-sm px-4 pt-3 pb-2.5">
        <div className="flex items-center justify-between mb-2.5 relative">
          <button
            type="button"
            onClick={() => {
              setAreaOpen((v) => !v);
              setShowAlerts(false);
            }}
            className="flex items-center gap-1.5 text-[14px] font-extrabold text-[#0F172A] hover:text-[#5046E5] transition-colors cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#5046E5] shrink-0" />
            <span className="truncate max-w-[235px]">{selectedArea}</span>
            <ChevronDown className={`w-4 h-4 text-[#475569] transition-transform ${areaOpen ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            aria-label="실시간 알림"
            onClick={() => {
              setShowAlerts((v) => !v);
              setHasUnreadAlert(false);
              setAreaOpen(false);
            }}
            className="relative w-9 h-9 rounded-full bg-white border border-[#E5E9F2] flex items-center justify-center text-[#1E293B] shadow-xs hover:bg-[#F8FAFC] cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {hasUnreadAlert && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF4E26] ring-2 ring-white" />
            )}
          </button>

          {/* Area Dropdown */}
          {areaOpen && (
            <div className="absolute top-10 left-0 right-10 z-30 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-1.5">
              {CAMPUS_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    setSelectedArea(area);
                    setAreaOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer ${
                    selectedArea === area
                      ? 'bg-[#EEF0FF] text-[#5046E5]'
                      : 'text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          )}

          {/* Notifications Popover */}
          {showAlerts && (
            <div className="absolute top-10 right-0 w-[300px] z-30 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-extrabold text-[#0F172A]">캠퍼스 실시간 제보</span>
                <button
                  type="button"
                  onClick={() => setShowAlerts(false)}
                  className="text-[#94A3B8] hover:text-[#475569] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 text-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setShowAlerts(false);
                    onSelectSpot('spot-roastery-michu');
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-[#FFF4F0] hover:bg-[#FFE8DF] transition-colors cursor-pointer"
                >
                  <p className="font-bold text-[#9A3412]">로스터리 미추 · 잔여 5석</p>
                  <p className="text-[#475569] mt-0.5">12분 전 항공운항과 학우가 콘센트 빈 자리를 제보했어요</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAlerts(false);
                    onSelectSpot('spot-mirim-theater');
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-[#EEF0FF] hover:bg-[#E0E4FF] transition-colors cursor-pointer"
                >
                  <p className="font-bold text-[#4338CA]">동인천 미림극장 · 오늘 16:30 회차</p>
                  <p className="text-[#475569] mt-0.5">독립영화 상영 잔여 4석 남았어요 (1인 8,000원)</p>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-white border border-[#E5E9F2] focus-within:border-[#5046E5] rounded-xl px-3.5 h-10 shadow-2xs transition-colors">
          <Search className="w-4 h-4 text-[#94A3B8] shrink-0 mr-2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="후문 6천원대 혼밥, 동인천 감성 카페 검색"
            className="w-full bg-transparent text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-[#94A3B8] hover:text-[#475569] ml-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Horizontal Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 pt-1 pb-3">
        {HOME_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-white text-[#475569] border border-[#E5E9F2] hover:border-[#CBD5E1]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Coral-Orange LIVE Banner */}
      <div className="px-4 mb-4">
        <button
          type="button"
          onClick={() => onSelectSpot('spot-roastery-michu')}
          className="w-full text-left bg-[#FF4E26] hover:bg-[#F4431B] active:scale-[0.99] rounded-2xl p-4 text-white shadow-[0_6px_18px_rgba(255,78,38,0.28)] transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 bg-white text-[#FF4E26] px-2.5 py-0.5 rounded-full text-[11px] font-extrabold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4E26]" />
              LIVE
            </span>
            <span className="text-[12px] font-bold text-white/95">오늘 체크인 2배 포인트 (D-1)</span>
          </div>
          <p className="text-[16px] font-extrabold leading-[1.35] tracking-tight">
            지금 공강 타임어택! 후문 도보 5분 빈 좌석 카페 3곳
          </p>
        </button>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between px-4 mb-2.5">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] font-extrabold text-[#0F172A]">재학생 실방문 큐레이션</h2>
          {selectedInterests.length > 0 && (
            <span className="text-[11px] font-bold text-[#5046E5] bg-[#EEF0FF] px-2 py-0.5 rounded-full">
              맞춤 {selectedInterests.length}개 반영
            </span>
          )}
        </div>
        <span className="text-[11px] font-semibold text-[#64748B]">실시간 업데이트</span>
      </div>

      {/* Spot & Course Feed Cards */}
      <div className="px-4 space-y-3.5">
        {filteredSpots.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E5E9F2] p-6 text-center">
            <p className="text-[14px] font-bold text-[#1E293B] mb-1">조건에 맞는 스팟이 아직 없어요</p>
            <p className="text-[12px] text-[#64748B] mb-3">다른 구역이나 전체 카테고리를 눌러 확인해 보세요.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('전체');
                setSelectedArea(CAMPUS_AREAS[0]);
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#5046E5] text-white text-[12px] font-bold cursor-pointer"
            >
              전체 스팟 보기
            </button>
          </div>
        ) : (
          filteredSpots.map((spot) => {
            const customSummary = INITIAL_FEED_CARD_SUMMARIES[spot.id];
            const headline = customSummary?.headline ?? spot.title;
            const priceText = customSummary?.priceText ?? spot.priceLabel;
            const badgeText = customSummary?.badgeText ?? spot.verifiedSummary;

            return (
              <article
                key={spot.id}
                onClick={() => onSelectSpot(spot.id)}
                className="bg-white rounded-2xl border border-[#E5E9F2] overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-[#C7D2FE] active:scale-[0.99] transition-all cursor-pointer"
              >
                {/* Image Header */}
                <div className="relative h-40 bg-[#EDF0F7] overflow-hidden">
                  <img
                    src={spot.heroImage}
                    alt={spot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-xs ${
                      spot.badgeTone === 'peach'
                        ? 'bg-[#FFEBE3] text-[#B4421E]'
                        : 'bg-[#EEF0FF] text-[#4338CA]'
                    }`}
                  >
                    {spot.categoryBadge}
                  </span>
                  {spot.remainingSeats !== undefined && (
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-xs text-white text-[11px] font-bold">
                      잔여 {spot.remainingSeats}석
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-3.5">
                  <h3 className="text-[15px] font-extrabold text-[#0F172A] leading-[1.35] mb-2">
                    {headline}
                  </h3>

                  {customSummary?.isAltLayout ? (
                    <div className="flex items-center gap-1.5 text-[12px] text-[#64748B] font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#FF4E26] shrink-0" />
                      <span className="truncate">{priceText}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-[12px] mb-2">
                        <span className="font-extrabold text-[#9A3412] tabular-nums">{priceText}</span>
                        <span className="text-[#64748B] font-medium">{spot.walkTimeLabel}</span>
                      </div>
                      <div className="flex items-start gap-1.5 pt-2 border-t border-[#F1F5F9]">
                        <BadgeCheck className="w-4 h-4 text-[#5046E5] shrink-0 mt-0.5" />
                        <span className="text-[12px] text-[#475569] font-medium leading-snug">
                          {badgeText}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

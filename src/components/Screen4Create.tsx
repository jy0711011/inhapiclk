import { useRef, useState } from 'react';
import { Camera, Check, Plus, Search, Zap } from 'lucide-react';
import { AUTOCOMPLETE_PLACES, IMG_MIRIM_THEATER } from '../data/mockData';
import type { SpotItem } from '../types/inha';

interface Screen4CreateProps {
  currentPoints: number;
  nextLevelPoints: number;
  onPublishSpot: (newSpot: SpotItem) => void;
}

const CATEGORY_OPTIONS = [
  '#레트로·독립상영관',
  '#조용한 작업 카페',
  '#가성비 혼밥',
  '#공강 야경',
];

const BUDGET_OPTIONS = ['~7,000원', '7,000~12,000원', '12,000원~'] as const;
const CONVENIENCE_OPTIONS = ['혼자 가기 좋음', '콘센트/와이파이', '비 오는 날 추천'];

export function Screen4Create({ currentPoints, nextLevelPoints, onPublishSpot }: Screen4CreateProps) {
  const [mode, setMode] = useState<'single' | 'course'>('single');
  const [placeQuery, setPlaceQuery] = useState('동인천 미림극장');
  const [address, setAddress] = useState('인천 동구 화도진로 31 · 동인천역 4번 출구 도보 3분');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('#레트로·독립상영관');
  const [selectedBudget, setSelectedBudget] = useState<(typeof BUDGET_OPTIONS)[number]>('7,000~12,000원');
  const [menuInput, setMenuInput] = useState('조조·독립영화 티켓 8,000원');
  const [selectedConveniences, setSelectedConveniences] = useState<string[]>(['혼자 가기 좋음']);
  const [tipInput, setTipInput] = useState(
    '공강 2시간 비었을 때 지하철 타고 동인천역 4번 출구로 가면 딱 맞아요'
  );
  const [photos, setPhotos] = useState<{ url: string; label: string }[]>([
    { url: IMG_MIRIM_THEATER, label: '매표소 네온사인' },
  ]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const pointsRemaining = Math.max(0, nextLevelPoints - currentPoints);

  function showToast(text: string) {
    setToastMsg(text);
    window.setTimeout(() => setToastMsg(null), 2200);
  }

  function handleSelectAutocomplete(place: (typeof AUTOCOMPLETE_PLACES)[number]) {
    setPlaceQuery(place.name);
    setAddress(place.address);
    setSelectedCategory(place.category);
    setSelectedBudget(place.budget as (typeof BUDGET_OPTIONS)[number]);
    setMenuInput(place.menu);
    setTipInput(place.tip);
    setPhotos([{ url: place.image, label: place.photoLabel }]);
    setShowSuggestions(false);
  }

  function toggleConvenience(tag: string) {
    setSelectedConveniences((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  }

  function handleAddPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || photos.length >= 4) return;
    const url = URL.createObjectURL(file);
    setPhotos((prev) => [...prev, { url, label: `현장 컷 ${prev.length + 1}` }]);
  }

  function handleQuickPresetPhoto(slotIndex: number) {
    if (photos.length >= 4) return;
    const fallback = AUTOCOMPLETE_PLACES[slotIndex % AUTOCOMPLETE_PLACES.length];
    setPhotos((prev) => [...prev, { url: fallback.image, label: fallback.photoLabel }]);
  }

  function handleSubmit() {
    if (!placeQuery.trim()) {
      showToast('장소명을 먼저 입력해 주세요.');
      return;
    }

    const numericPrice = parseInt(menuInput.replace(/[^\d]/g, ''), 10) || 8000;
    const badgeLabel =
      mode === 'course'
        ? '오늘의 공강 루트'
        : selectedCategory.replace('#', '');

    const createdSpot: SpotItem = {
      id: `spot-custom-${Date.now()}`,
      title: mode === 'course' ? `${placeQuery} 공강 추천 코스` : placeQuery,
      shortName: placeQuery,
      area: address.includes('동인천') ? '동인천·신포동' : '인하대 후문',
      categoryBadge: badgeLabel,
      badgeTone: selectedCategory.includes('혼밥') ? 'peach' : 'lavender',
      filterCategory: selectedCategory.includes('혼밥')
        ? '인하대 후문 가성비 맛집'
        : selectedCategory.includes('작업')
        ? '조용한 작업 카페'
        : '동인천 레트로 스팟',
      priceLabel: `예상 예산 1인 ${numericPrice.toLocaleString('ko-KR')}원`,
      estimatedBudgetKrw: numericPrice,
      walkTimeLabel: address.split('·')[1]?.trim() || '후문 도보 5분',
      verifiedSummary: '방금 재학생이 직접 등록한 따끈한 실방문 스팟',
      verifiedCount: 1,
      savedCount: 1,
      liveSeatStatus: '방금 등록됨 · 재학생 실시간 큐레이션 반영',
      remainingSeats: 6,
      heroImage: photos[0]?.url || IMG_MIRIM_THEATER,
      galleryImages: photos.map((p, i) => ({
        url: p.url,
        caption: `포토존 · ${p.label} (${i + 1}/${photos.length})`,
      })),
      menus: [
        { name: menuInput.replace(/\s*\d[\d,]*원.*$/, '') || '대표 메뉴', priceKrw: numericPrice },
        { name: '아메리카노/음료', priceKrw: 3800 },
      ],
      seatSpec: selectedConveniences.join(' · ') || '혼자 가기 좋음',
      tips: tipInput || '공강 시간에 가볍게 들르기 좋은 로컬 스팟이에요.',
      address,
      tags: [selectedCategory, ...selectedConveniences.map((c) => `#${c}`)],
      mapCoords: { x: 48, y: 50 },
      isSaved: false,
      isVisited: true,
    };

    onPublishSpot(createdSpot);
  }

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8FC] overflow-hidden relative">
      {toastMsg && (
        <div className="absolute top-3 left-4 right-4 z-40 flex justify-center pointer-events-none">
          <div className="bg-[#0F172A] text-white text-[12px] font-bold px-4 py-2 rounded-full shadow-lg">
            {toastMsg}
          </div>
        </div>
      )}

      {/* Scrollable Form */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-4 space-y-3.5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-[19px] font-extrabold text-[#0F172A] tracking-tight">스팟 · 코스 등록</h1>
          <button
            type="button"
            onClick={() => showToast('작성 중인 스팟 정보가 임시저장되었어요.')}
            className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[12px] font-bold text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            임시저장
          </button>
        </div>

        {/* Segmented Control */}
        <div className="grid grid-cols-2 p-1 bg-[#EEF1F7] rounded-xl">
          <button
            type="button"
            onClick={() => setMode('single')}
            className={`py-2 rounded-lg text-[13px] font-extrabold transition-all cursor-pointer ${
              mode === 'single' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-[#64748B]'
            }`}
          >
            단일 스팟 등록
          </button>
          <button
            type="button"
            onClick={() => setMode('course')}
            className={`py-2 rounded-lg text-[13px] font-extrabold transition-all cursor-pointer ${
              mode === 'course' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-[#64748B]'
            }`}
          >
            공강 코스 묶기
          </button>
        </div>

        {/* Lavender Auto-fill Tip Banner */}
        <div className="flex items-start gap-2 bg-[#EEF0FF] rounded-xl px-3.5 py-2.5">
          <Zap className="w-4 h-4 text-[#5046E5] shrink-0 mt-0.5 fill-[#5046E5]" />
          <p className="text-[12px] font-bold text-[#4338CA] leading-snug">
            긴 글 필요 없어요 · 장소명만 검색하면 주소·영업시간·가격대(KRW)를 1초 만에 불러와요
          </p>
        </div>

        {/* Card 1: Place Search & Category */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 space-y-3 relative">
          <div>
            <label className="block text-[12px] font-extrabold text-[#1E293B] mb-1.5" htmlFor="spot-place-search">
              장소 검색
            </label>
            <div className="flex items-center border-[1.5px] border-[#5046E5] rounded-xl px-3 h-11 bg-white">
              <Search className="w-4 h-4 text-[#5046E5] shrink-0 mr-2" />
              <input
                id="spot-place-search"
                type="text"
                value={placeQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setPlaceQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="장소명을 검색하세요"
                className="flex-1 bg-transparent text-[13px] font-bold text-[#0F172A] focus:outline-none min-w-0"
              />
              <span className="ml-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EEF0FF] text-[#5046E5] text-[11px] font-bold shrink-0">
                <Check className="w-3 h-3" />
                자동완성
              </span>
            </div>

            {showSuggestions && (
              <div className="mt-1.5 bg-white border border-[#E2E8F0] rounded-xl shadow-lg p-1.5 space-y-1 z-20">
                {AUTOCOMPLETE_PLACES.map((place) => (
                  <button
                    key={place.name}
                    type="button"
                    onClick={() => handleSelectAutocomplete(place)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F6FF] transition-colors cursor-pointer"
                  >
                    <p className="text-[12px] font-bold text-[#0F172A]">{place.name}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{place.address}</p>
                  </button>
                ))}
              </div>
            )}

            <p className="text-[11px] text-[#64748B] font-medium mt-1.5">{address}</p>
          </div>

          <div>
            <p className="text-[12px] font-extrabold text-[#1E293B] mb-2">카테고리 선택</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#5046E5] text-white shadow-xs'
                        : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 2: Budget, Menu, Convenience */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 space-y-3.5">
          <div>
            <p className="text-[12px] font-extrabold text-[#1E293B] mb-2">1인 평균 예산(KRW)</p>
            <div className="grid grid-cols-3 gap-2">
              {BUDGET_OPTIONS.map((opt) => {
                const active = selectedBudget === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedBudget(opt)}
                    className={`h-9 rounded-full text-[12px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#5046E5] text-white shadow-xs'
                        : 'bg-white text-[#475569] border border-[#E2E8F0]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-extrabold text-[#1E293B] mb-1.5" htmlFor="spot-menu-input">
              대표 메뉴 / 이용권
            </label>
            <input
              id="spot-menu-input"
              type="text"
              value={menuInput}
              onChange={(e) => setMenuInput(e.target.value)}
              className="w-full h-10 bg-[#F4F6FA] rounded-xl px-3.5 text-[13px] font-bold text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#5046E5]"
            />
          </div>

          <div>
            <p className="text-[12px] font-extrabold text-[#1E293B] mb-2">편의 태그</p>
            <div className="flex flex-wrap gap-2">
              {CONVENIENCE_OPTIONS.map((tag) => {
                const active = selectedConveniences.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleConvenience(tag)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-white border-[1.5px] border-[#5046E5] text-[#5046E5]'
                        : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {active ? `✓ ${tag} ON` : tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 3: Photos & Tip */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-extrabold text-[#1E293B]">현장 사진 & 포토존 등록</p>
            <span className="text-[12px] font-bold text-[#64748B] tabular-nums">{photos.length}/4</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((slot) => {
              const photo = photos[slot];
              if (photo) {
                return (
                  <div
                    key={`slot-${slot}`}
                    className="relative aspect-square rounded-xl overflow-hidden border-[1.5px] border-[#5046E5] bg-[#EEF0FF]"
                  >
                    <img
                      src={photo.url}
                      alt={photo.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-[#0F172A]/85 text-white text-[9px] font-bold px-1 py-0.5 text-center truncate">
                      {photo.label}
                    </span>
                  </div>
                );
              }

              return (
                <button
                  key={`slot-${slot}`}
                  type="button"
                  onClick={() => (slot === photos.length ? fileRef.current?.click() : handleQuickPresetPhoto(slot))}
                  className="aspect-square rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#F1F5F9] flex flex-col items-center justify-center gap-1 text-[#64748B] cursor-pointer"
                >
                  {slot === 1 ? <Camera className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span className="text-[10px] font-bold">+ 사진 추가</span>
                </button>
              );
            })}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleAddPhoto} className="hidden" />
          </div>

          <div>
            <label className="block text-[12px] font-extrabold text-[#1E293B] mb-1.5" htmlFor="spot-tip-input">
              한 줄 꿀팁
            </label>
            <textarea
              id="spot-tip-input"
              rows={2}
              value={tipInput}
              onChange={(e) => setTipInput(e.target.value)}
              className="w-full bg-[#F4F6FA] rounded-xl p-3 text-[12px] font-medium text-[#1E293B] leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#5046E5] resize-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Sticky Reward CTA */}
      <div className="shrink-0 bg-white border-t border-[#E6EAF2] px-4 pt-2.5 pb-3">
        <div className="flex items-center justify-between text-[11px] font-bold mb-2">
          <span className="text-[#5046E5]">
            Lv.4 인천 마스터까지 {pointsRemaining}P 남음
          </span>
          <span className="text-[#64748B] tabular-nums">
            {currentPoints} / {nextLevelPoints}P
          </span>
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full h-12 rounded-2xl bg-[#5046E5] hover:bg-[#4338CA] active:scale-[0.99] text-white text-[14px] font-extrabold shadow-[0_5px_15px_rgba(80,70,229,0.3)] transition-all cursor-pointer"
        >
          로컬 큐레이션에 등록하고 +30P 받기
        </button>
      </div>
    </div>
  );
}

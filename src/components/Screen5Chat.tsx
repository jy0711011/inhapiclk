import { useEffect, useRef, useState } from 'react';
import { Check, MapPinPlus, Send, Users } from 'lucide-react';
import { IMG_STUDENT_AVATAR } from '../data/mockData';
import type { ChatMessage, SpotItem } from '../types/inha';

interface Screen5ChatProps {
  messages: ChatMessage[];
  spots: SpotItem[];
  onSendMessage: (text: string, attachedSpot?: SpotItem) => void;
  onSelectSpot: (spotId: string) => void;
}

const TIME_SLOTS = ['오늘 13:30', '오늘 15:00', '내일 12:00'];
const VIBE_TAGS = ['#조용히 각자 할 일', '#밥만 빠르게 30분', '#포토존 사진 품앗이'];

export function Screen5Chat({ messages, spots, onSendMessage, onSelectSpot }: Screen5ChatProps) {
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [selectedVibes, setSelectedVibes] = useState<string[]>(['#조용히 각자 할 일']);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [inputText, setInputText] = useState('');
  const [showSpotPicker, setShowSpotPicker] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  function toggleVibe(tag: string) {
    setSelectedVibes((prev) =>
      prev.includes(tag) ? (prev.length > 1 ? prev.filter((t) => t !== tag) : prev) : [...prev, tag]
    );
  }

  function handleConfirmSchedule() {
    setIsConfirmed(true);
    onSendMessage(`${selectedTime} 공강 번개 약속 확정했어요! (${selectedVibes.join(' ')})`);
  }

  function handleProposeTime() {
    const currentIdx = TIME_SLOTS.indexOf(selectedTime);
    const nextSlot = TIME_SLOTS[(currentIdx + 1) % TIME_SLOTS.length];
    setSelectedTime(nextSlot);
    setIsConfirmed(false);
    onSendMessage(`혹시 ${nextSlot} 시간대로 변경 가능할까요?`);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  }

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8FC] overflow-hidden relative">
      {/* Top Peer Header */}
      <div className="shrink-0 bg-white border-b border-[#E6EAF2] px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={IMG_STUDENT_AVATAR}
            alt="산업디자인과 24학번 프로필"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-[#E2E8F0] shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[14px] font-extrabold text-[#0F172A] truncate">산업디자인과 24학번</p>
            <p className="text-[11px] font-bold text-[#5046E5]">실방문 지수 98%</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 bg-[#FF522B] text-white px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          오늘 공강 ON (13:30~15:00)
        </span>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-4 space-y-3.5">
        {/* Behavioral Social Proof Banner */}
        <div className="flex items-start gap-2 bg-[#EEF0FF] rounded-2xl px-3.5 py-2.5">
          <Users className="w-4 h-4 text-[#5046E5] shrink-0 mt-0.5" />
          <p className="text-[11.5px] font-bold text-[#4338CA] leading-snug">
            사실 인하공전 재학생 74%가 1~2시간 공강 때 가벼운 혼밥·카공 동행을 원해요 · 이번 주 공강 번개 23건 성사!
          </p>
        </div>

        {/* Appointment Scheduler Card */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <div className="h-1.5 bg-[#5046E5]" />
          <div className="p-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-extrabold text-[#5046E5]">공강 번개 약속 스케줄러</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFEBE3] text-[#9A3412] text-[11px] font-extrabold tabular-nums">
                1인 10,300원
              </span>
            </div>

            <h2 className="text-[16px] font-extrabold text-[#0F172A] leading-snug mb-3">
              후문 6,500원 돈까스집 → 로스터리 미추
            </h2>

            {/* Time Slots */}
            <div className="flex items-center gap-1.5 mb-2.5">
              {TIME_SLOTS.map((slot) => {
                const active = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedTime(slot);
                      setIsConfirmed(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#5046E5] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            {/* Vibe Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3.5">
              {VIBE_TAGS.map((tag) => {
                const active = selectedVibes.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleVibe(tag)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                      active ? 'bg-[#EEF0FF] text-[#5046E5]' : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleConfirmSchedule}
                className={`h-10 rounded-xl text-[12.5px] font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  isConfirmed
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-[#5046E5] hover:bg-[#4338CA] text-white shadow-xs'
                }`}
              >
                {isConfirmed ? <Check className="w-3.5 h-3.5" /> : null}
                <span>{isConfirmed ? '공강 약속 확정됨' : '공강 약속 확정하기'}</span>
              </button>
              <button
                type="button"
                onClick={handleProposeTime}
                className="h-10 rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#1E293B] text-[12.5px] font-bold cursor-pointer"
              >
                시간 변경 제안
              </button>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="space-y-3 pt-1">
          {messages.map((msg) => {
            if (msg.sender === 'me') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[78%] bg-[#5046E5] text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 shadow-xs">
                    {msg.text && <p className="text-[13px] leading-relaxed font-medium">{msg.text}</p>}
                    {msg.attachedSpot && (
                      <button
                        type="button"
                        onClick={() => onSelectSpot(msg.attachedSpot!.id)}
                        className="mt-1.5 flex items-center gap-2.5 bg-white/15 rounded-xl p-2 text-left w-full cursor-pointer"
                      >
                        <img
                          src={msg.attachedSpot.image}
                          alt={msg.attachedSpot.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[12px] font-bold text-white truncate">{msg.attachedSpot.name}</p>
                          <p className="text-[11px] text-white/85 truncate">{msg.attachedSpot.subtitle}</p>
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex items-start gap-2">
                {!msg.attachedSpot ? (
                  <img
                    src={IMG_STUDENT_AVATAR}
                    alt="상대 학우"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-[#E2E8F0] shrink-0 mt-0.5"
                  />
                ) : (
                  <div className="w-8 shrink-0" />
                )}

                {msg.attachedSpot ? (
                  <button
                    type="button"
                    onClick={() => onSelectSpot(msg.attachedSpot!.id)}
                    className="flex-1 max-w-[82%] bg-white border border-[#E5E9F2] hover:border-[#C7D2FE] rounded-2xl p-3 flex items-center gap-3 shadow-2xs text-left transition-all cursor-pointer"
                  >
                    <img
                      src={msg.attachedSpot.image}
                      alt={msg.attachedSpot.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#F1F5F9]"
                    />
                    <div className="min-w-0">
                      <p className="text-[13px] font-extrabold text-[#0F172A] truncate">{msg.attachedSpot.name}</p>
                      <p className="text-[11.5px] font-bold text-[#9A3412] truncate mt-0.5">
                        {msg.attachedSpot.subtitle}
                      </p>
                    </div>
                  </button>
                ) : (
                  <div className="max-w-[78%] bg-white border border-[#E5E9F2] text-[#1E293B] rounded-2xl rounded-tl-sm px-3.5 py-2.5 shadow-2xs">
                    <p className="text-[13px] leading-relaxed font-medium">{msg.text}</p>
                  </div>
                )}
              </div>
            );
          })}
          <div ref={scrollEndRef} />
        </div>
      </div>

      {/* Spot Attachment Quick Picker */}
      {showSpotPicker && (
        <div className="shrink-0 bg-white border-t border-[#E6EAF2] px-4 py-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold text-[#5046E5]">공강 스팟 카드 바로 보내기</span>
            <button
              type="button"
              onClick={() => setShowSpotPicker(false)}
              className="text-[11px] font-bold text-[#64748B] cursor-pointer"
            >
              닫기
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {spots.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSendMessage('', s);
                  setShowSpotPicker(false);
                }}
                className="shrink-0 flex items-center gap-2 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#5046E5] rounded-xl px-2.5 py-1.5 cursor-pointer"
              >
                <img
                  src={s.heroImage}
                  alt={s.shortName}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-lg object-cover"
                />
                <span className="text-[11.5px] font-bold text-[#0F172A] whitespace-nowrap">{s.shortName}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-white border-t border-[#E6EAF2] px-3 py-2.5 flex items-center gap-2"
      >
        <button
          type="button"
          aria-label="스팟 첨부"
          onClick={() => setShowSpotPicker((v) => !v)}
          className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            showSpotPicker
              ? 'bg-[#EEF0FF] border-[#5046E5] text-[#5046E5]'
              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <MapPinPlus className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="메시지를 입력하세요..."
          className="flex-1 h-10 bg-[#F4F6FA] border border-[#E5E9F2] focus:border-[#5046E5] rounded-full px-4 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
        />

        <button
          type="submit"
          aria-label="메시지 전송"
          className="w-10 h-10 rounded-full bg-[#5046E5] hover:bg-[#4338CA] active:scale-95 text-white flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 -ml-0.5" />
        </button>
      </form>
    </div>
  );
}

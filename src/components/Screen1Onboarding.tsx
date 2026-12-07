import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, ShieldCheck, Sparkles, X } from 'lucide-react';
import { ONBOARDING_INTERESTS } from '../data/mockData';
import { normalizeItcEmail, sendItcEmailOtp, verifyItcEmailOtp } from '../lib/supabase';

interface Screen1OnboardingProps {
  selectedInterests: string[];
  onToggleInterest: (tag: string) => void;
  onAuthenticated: (email: string) => void;
  onSkip: () => void;
}

export function Screen1Onboarding({
  selectedInterests,
  onToggleInterest,
  onAuthenticated,
  onSkip,
}: Screen1OnboardingProps) {
  const [studentInput, setStudentInput] = useState('inhapick_24');
  const [otpCode, setOtpCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(174); // 02:54 initial display matching mockup
  const [otpSent, setOtpSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'info' | 'error' | 'success'; text: string } | null>(null);
  const [showWebmailModal, setShowWebmailModal] = useState(false);
  const lastAutoVerifiedRef = useRef<string>('');

  useEffect(() => {
    if (!otpSent || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpSent, secondsLeft]);

  const formattedTimer = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
  const hasDomainAlready = studentInput.trim().toLowerCase().includes('@itc.ac.kr');
  const spotMatchCount = Math.max(24, 36 + selectedInterests.length * 6);

  async function handleSendOtp() {
    if (isSending) return;
    setIsSending(true);
    setFeedback(null);

    const res = await sendItcEmailOtp(studentInput);
    setIsSending(false);

    if (res.ok) {
      setOtpSent(true);
      setSecondsLeft(174);
      setFeedback({ type: 'success', text: res.message });
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  }

  async function runVerifyOtp(codeToVerify: string) {
    if (isVerifying) return;
    const clean = codeToVerify.replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) {
      setFeedback({ type: 'error', text: '6자리 숫자 인증번호를 모두 입력해 주세요.' });
      return;
    }

    setIsVerifying(true);
    setFeedback(null);

    const res = await verifyItcEmailOtp(studentInput, clean);
    setIsVerifying(false);

    if (res.ok) {
      setFeedback({ type: 'success', text: res.message });
      window.setTimeout(() => {
        onAuthenticated(res.email || normalizeItcEmail(studentInput));
      }, 350);
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  }

  function handleOtpChange(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 6);
    setOtpCode(digits);
    if (digits.length === 6 && lastAutoVerifiedRef.current !== digits) {
      lastAutoVerifiedRef.current = digits;
      void runVerifyOtp(digits);
    } else if (digits.length < 6) {
      lastAutoVerifiedRef.current = '';
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#F8F9FC] relative">
      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-24">
        {/* Top Progress + Skip Row */}
        <div className="flex items-center gap-2.5 mb-5">
          <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#5046E5] rounded-full transition-all duration-300"
              style={{ width: otpSent ? '88%' : '76%' }}
            />
          </div>
          <span className="text-[11px] font-bold text-[#5046E5] whitespace-nowrap shrink-0">거의 완료</span>
          <button
            type="button"
            onClick={onSkip}
            className="text-[11px] font-semibold text-[#64748B] hover:text-[#1E293B] bg-white border border-[#E2E8F0] rounded-full px-2.5 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            건너뛰기(Skip)
          </button>
        </div>

        {/* Brand Lockup */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-[#5046E5] flex items-center justify-center shadow-sm">
            <MapPin className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-[17px] font-extrabold text-[#5046E5] tracking-tight">InhaPick</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-[22px] leading-[1.32] font-extrabold text-[#0F172A] tracking-tight mb-4">
          인하공전 재학생만의 찐 인하대 후문·인천 로컬 지도
        </h1>

        {/* Interest Header */}
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[13px] font-bold text-[#1E293B]">먼저 내 공강 취향을 2개 이상 골라보세요</span>
          <span className="text-[12px] font-bold text-[#5046E5] tabular-nums">{selectedInterests.length}개 선택됨</span>
        </div>

        {/* Interest Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {ONBOARDING_INTERESTS.map((tag) => {
            const active = selectedInterests.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onToggleInterest(tag)}
                className={`px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#5046E5] text-white shadow-[0_3px_10px_rgba(80,70,229,0.28)]'
                    : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#C7D2FE]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Social/Curiosity Hook Banner */}
        <div className="flex items-center gap-2 bg-[#EEF0FF] rounded-xl px-3.5 py-2.5 mb-4">
          <Sparkles className="w-4 h-4 text-[#5046E5] shrink-0" />
          <p className="text-[12px] font-bold text-[#4338CA] leading-snug">
            방금 고른 취향 맞춤 로컬 스팟 {spotMatchCount}곳이 인증 후 바로 열려요
          </p>
        </div>

        {/* Webmail Auth Card */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] mb-3.5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[15px] font-extrabold text-[#0F172A]">재학생 웹메일 인증</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#5046E5] text-[11px] font-bold">
              인하공전 전용
            </span>
          </div>

          {/* Email Input */}
          <label className="block text-[12px] font-bold text-[#334155] mb-1.5" htmlFor="itc-email-input">
            인하공전 웹메일
          </label>
          <div className="flex items-center gap-2 mb-3.5">
            <div className="flex-1 flex items-center bg-[#F8FAFC] border border-[#E2E8F0] focus-within:border-[#5046E5] rounded-xl px-3 h-11 transition-colors">
              <input
                id="itc-email-input"
                type="text"
                value={studentInput}
                onChange={(e) => setStudentInput(e.target.value)}
                placeholder="학번 또는 아이디"
                className="w-full bg-transparent text-[13px] font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none min-w-0"
              />
              {!hasDomainAlready && (
                <span className="ml-1.5 px-2 py-0.5 rounded-md bg-[#EEF0FF] text-[#5046E5] text-[11px] font-bold shrink-0">
                  @itc.ac.kr
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={isSending}
              className="h-11 px-3 rounded-xl border border-[#5046E5] bg-white hover:bg-[#F5F6FF] text-[#5046E5] text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isSending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
              <span>{otpSent ? '재발송' : '인증번호 받기'}</span>
            </button>
          </div>

          {/* 6-digit OTP Input */}
          <label className="block text-[12px] font-bold text-[#334155] mb-1.5" htmlFor="itc-otp-input">
            인증번호 6자리
          </label>
          <div className="flex items-center bg-[#F8FAFC] border border-[#E2E8F0] focus-within:border-[#5046E5] rounded-xl px-3.5 h-11 transition-colors">
            <input
              id="itc-otp-input"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpCode}
              onChange={(e) => handleOtpChange(e.target.value)}
              placeholder="6자리 숫자 입력"
              className="flex-1 bg-transparent text-[13px] font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none tracking-wider font-mono-num"
            />
            {isVerifying ? (
              <Loader2 className="w-4 h-4 text-[#5046E5] animate-spin shrink-0" />
            ) : (
              <span className="font-mono-num text-[12px] font-bold text-[#C2410C] shrink-0">{formattedTimer}</span>
            )}
          </div>

          {feedback && (
            <div
              className={`mt-3 rounded-xl px-3 py-2.5 flex items-start gap-2 text-[12px] leading-relaxed font-medium ${
                feedback.type === 'error'
                  ? 'bg-[#FFF1EB] text-[#B91C1C]'
                  : feedback.type === 'success'
                  ? 'bg-[#EEF0FF] text-[#4338CA]'
                  : 'bg-[#F1F5F9] text-[#334155]'
              }`}
            >
              {feedback.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#DC2626]" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#5046E5]" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>

        {/* Privacy Assurance Card */}
        <div className="bg-white rounded-2xl border border-[#E5E9F2] p-3.5">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#5046E5] shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-[12px] text-[#475569] leading-relaxed">
                학번·실명은 절대 공개되지 않아요 · <span className="font-semibold text-[#334155]">@itc.ac.kr</span> 인증 후 즉시 암호화 폐기(10초 완료)
              </p>
              <div className="flex justify-end mt-1.5">
                <button
                  type="button"
                  onClick={() => setShowWebmailModal(true)}
                  className="text-[11px] font-semibold text-[#5046E5] underline underline-offset-2 hover:text-[#4338CA] cursor-pointer"
                >
                  인하공전 웹메일 바로 열기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky CTA */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#F8F9FC] via-[#F8F9FC] to-transparent px-4 pt-3 pb-5">
        <button
          type="button"
          onClick={() => void runVerifyOtp(otpCode)}
          disabled={isVerifying}
          className="w-full h-[50px] rounded-2xl bg-[#5046E5] hover:bg-[#4338CA] active:scale-[0.99] text-white text-[14px] font-bold shadow-[0_6px_18px_rgba(80,70,229,0.32)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          <span>인증 완료하고 {spotMatchCount}개 로컬 스팟 열기</span>
        </button>
      </div>

      {/* In-app Webmail Info Sheet (avoids window.open inside iframe) */}
      {showWebmailModal && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#5046E5]" />
                <h3 className="text-[15px] font-extrabold text-[#0F172A]">인하공전 웹메일 확인 안내</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowWebmailModal(false)}
                className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[13px] text-[#475569] leading-relaxed mb-3">
              인하공업전문대학 포털(<span className="font-semibold text-[#1E293B]">mail.itc.ac.kr</span>) 로그인 후 받은편지함 또는 스팸메일함에서 6자리 인증번호를 확인해 주세요.
            </p>
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-[12px] text-[#475569] mb-4 space-y-1">
              <p>• 입력한 아이디: <span className="font-bold text-[#0F172A]">{normalizeItcEmail(studentInput) || '202312045@itc.ac.kr'}</span></p>
              <p>• 빠른 테스트가 필요할 때는 우측 상단 <span className="font-bold text-[#5046E5]">건너뛰기(Skip)</span>를 누르면 즉시 홈 피드를 체험할 수 있어요.</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowWebmailModal(false);
                  onSkip();
                }}
                className="flex-1 h-11 rounded-xl border border-[#E2E8F0] text-[#334155] text-[13px] font-bold cursor-pointer"
              >
                테스트 계정으로 바로 입장
              </button>
              <button
                type="button"
                onClick={() => setShowWebmailModal(false)}
                className="flex-1 h-11 rounded-xl bg-[#5046E5] text-white text-[13px] font-bold cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

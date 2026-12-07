import { useState } from 'react';
import { BottomTabBar } from './components/BottomTabBar';
import { Screen1Onboarding } from './components/Screen1Onboarding';
import { Screen2Home } from './components/Screen2Home';
import { Screen3Detail } from './components/Screen3Detail';
import { Screen4Create } from './components/Screen4Create';
import { Screen5Chat } from './components/Screen5Chat';
import { Screen6Profile } from './components/Screen6Profile';
import {
  INITIAL_CHAT_MESSAGES,
  INITIAL_PROFILE,
  INITIAL_REVIEWS,
  INITIAL_SPOTS,
} from './data/mockData';
import type { AppTab, ChatMessage, ReviewItem, SpotItem, StudentProfile } from './types/inha';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    '#조용한 작업 카페',
    '#가성비 혼밥',
  ]);
  const [spots, setSpots] = useState<SpotItem[]>(INITIAL_SPOTS);
  const [selectedSpotId, setSelectedSpotId] = useState<string>(INITIAL_SPOTS[0].id);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);

  const activeSpot = spots.find((s) => s.id === selectedSpotId) ?? spots[0];

  function handleToggleInterest(tag: string) {
    setSelectedInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  }

  function handleAuthenticated(email: string) {
    setProfile((prev) => ({
      ...prev,
      email: email || '202312045@itc.ac.kr',
    }));
    setIsOnboarded(true);
    setActiveTab('home');
  }

  function handleSkipOnboarding() {
    setProfile((prev) => ({
      ...prev,
      email: '202312045@itc.ac.kr',
    }));
    setIsOnboarded(true);
    setActiveTab('home');
  }

  function handleSelectSpot(spotId: string) {
    setSelectedSpotId(spotId);
    setActiveTab('detail');
  }

  function handleToggleSaveSpot(spotId: string) {
    let wasSaved = false;
    setSpots((prev) =>
      prev.map((s) => {
        if (s.id !== spotId) return s;
        wasSaved = Boolean(s.isSaved);
        return {
          ...s,
          isSaved: !s.isSaved,
          savedCount: s.isSaved ? Math.max(0, s.savedCount - 1) : s.savedCount + 1,
        };
      })
    );
    setProfile((prev) => ({
      ...prev,
      savedCount: wasSaved ? Math.max(0, prev.savedCount - 1) : prev.savedCount + 1,
    }));
  }

  function handleCheckInSuccess(spot: SpotItem, photoUrl: string) {
    setSpots((prev) =>
      prev.map((s) =>
        s.id === spot.id
          ? { ...s, verifiedCount: s.verifiedCount + 1, isVisited: true }
          : s
      )
    );
    setProfile((prev) => {
      const nextPoints = prev.points + 15;
      const leveledUp = nextPoints >= prev.nextLevelPoints;
      return {
        ...prev,
        points: nextPoints,
        level: leveledUp ? prev.level + 1 : prev.level,
        levelTitle: leveledUp ? '인천 마스터' : prev.levelTitle,
        progressPercent: leveledUp ? 100 : Math.min(99, prev.progressPercent + 8),
        checkinCount: prev.checkinCount + 1,
        visitedCount: prev.visitedCount + 1,
      };
    });
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      spotId: spot.id,
      spotName: spot.shortName,
      priceKrw: spot.menus[0]?.priceKrw ?? spot.estimatedBudgetKrw,
      comment: `${spot.shortName} GPS 현장 컷 실방문 인증 완료!`,
      image: photoUrl,
      verifiedAt: '방금 전',
    };
    setReviews((prev) => [newReview, ...prev]);
  }

  function handlePublishSpot(newSpot: SpotItem) {
    setSpots((prev) => [newSpot, ...prev]);
    setProfile((prev) => {
      const nextPoints = prev.points + 30;
      const leveledUp = nextPoints >= prev.nextLevelPoints;
      return {
        ...prev,
        points: nextPoints,
        level: leveledUp ? prev.level + 1 : prev.level,
        levelTitle: leveledUp ? '인천 마스터' : prev.levelTitle,
        progressPercent: leveledUp ? 100 : Math.min(99, prev.progressPercent + 15),
        checkinCount: prev.checkinCount + 1,
      };
    });
    setSelectedSpotId(newSpot.id);
    setActiveTab('home');
  }

  function handleSendChatMessage(text: string, attachedSpot?: SpotItem) {
    const myMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: text || undefined,
      timestamp: '방금',
      attachedSpot: attachedSpot
        ? {
            id: attachedSpot.id,
            name: attachedSpot.shortName,
            subtitle: `현재 잔여 ${attachedSpot.remainingSeats ?? 4}석 · ${attachedSpot.menus[0]?.name ?? '대표'} ${(attachedSpot.menus[0]?.priceKrw ?? 3800).toLocaleString('ko-KR')}원`,
            image: attachedSpot.heroImage,
          }
        : undefined,
    };

    setChatMessages((prev) => [...prev, myMsg]);

    window.setTimeout(() => {
      const replyText = attachedSpot
        ? `${attachedSpot.shortName} 좋네요! 거기서 뵙고 각자 할 일 해요 :)`
        : '네 좋아요! 공강 시작 시간에 맞춰 후문 앞에서 잠깐 보고 같이 이동해요.';
      setChatMessages((prev) => [
        ...prev,
        {
          id: `msg-reply-${Date.now()}`,
          sender: 'peer',
          text: replyText,
          timestamp: '방금',
        },
      ]);
    }, 650);
  }

  return (
    <div className="min-h-screen w-full bg-[#E9EDF5] flex items-center justify-center sm:py-6 sm:px-4">
      {/* Centered 390px Smartphone Frame */}
      <div className="w-full sm:w-[390px] h-screen sm:h-[844px] bg-[#F8F9FC] sm:rounded-[40px] sm:border-[8px] sm:border-[#1E293B] sm:shadow-[0_24px_60px_rgba(15,23,42,0.22)] overflow-hidden flex flex-col relative">
        {/* Subtle Phone Notch / Speaker Bar (Desktop Preview Only) */}
        <div className="hidden sm:flex items-center justify-center pt-2 pb-1 bg-inherit shrink-0">
          <div className="w-24 h-4 rounded-full bg-[#0F172A]/90 flex items-center justify-end pr-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#334155]" />
          </div>
        </div>

        {!isOnboarded ? (
          <Screen1Onboarding
            selectedInterests={selectedInterests}
            onToggleInterest={handleToggleInterest}
            onAuthenticated={handleAuthenticated}
            onSkip={handleSkipOnboarding}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <Screen2Home
                spots={spots}
                selectedInterests={selectedInterests}
                onSelectSpot={handleSelectSpot}
              />
            )}
            {activeTab === 'detail' && (
              <Screen3Detail
                spot={activeSpot}
                onBack={() => setActiveTab('home')}
                onToggleSave={handleToggleSaveSpot}
                onCheckInSuccess={handleCheckInSuccess}
              />
            )}
            {activeTab === 'create' && (
              <Screen4Create
                currentPoints={profile.points}
                nextLevelPoints={profile.nextLevelPoints}
                onPublishSpot={handlePublishSpot}
              />
            )}
            {activeTab === 'chat' && (
              <Screen5Chat
                messages={chatMessages}
                spots={spots}
                onSendMessage={handleSendChatMessage}
                onSelectSpot={handleSelectSpot}
              />
            )}
            {activeTab === 'profile' && (
              <Screen6Profile
                profile={profile}
                spots={spots}
                reviews={reviews}
                onSelectSpot={handleSelectSpot}
                onResetToOnboarding={() => setIsOnboarded(false)}
              />
            )}

            <BottomTabBar activeTab={activeTab} onChangeTab={setActiveTab} />
          </>
        )}
      </div>
    </div>
  );
}

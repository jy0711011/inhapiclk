import { Compass, Home, MessageSquare, Plus, User } from 'lucide-react';
import type { AppTab } from '../types/inha';

interface BottomTabBarProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
}

export function BottomTabBar({ activeTab, onChangeTab }: BottomTabBarProps) {
  return (
    <nav
      aria-label="하단 내비게이션"
      className="relative z-30 shrink-0 bg-white border-t border-[#E6EAF2] px-2 pt-1.5 pb-2.5 select-none"
    >
      <div className="grid grid-cols-5 items-end">
        <button
          type="button"
          onClick={() => onChangeTab('home')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'home' ? 'text-[#5046E5]' : 'text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={activeTab === 'home' ? 2.4 : 1.9} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">홈</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab('detail')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'detail' ? 'text-[#5046E5]' : 'text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          <Compass className="w-5 h-5" strokeWidth={activeTab === 'detail' ? 2.4 : 1.9} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">스팟</span>
        </button>

        <div className="flex items-center justify-center -mt-4">
          <button
            type="button"
            aria-label="스팟 및 코스 등록"
            onClick={() => onChangeTab('create')}
            className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-[0_6px_16px_rgba(80,70,229,0.38)] transition-transform active:scale-95 cursor-pointer ${
              activeTab === 'create' ? 'bg-[#3E35C9] ring-4 ring-[#EEF0FF]' : 'bg-[#5046E5] hover:bg-[#4338CA]'
            }`}
          >
            <Plus className="w-6 h-6" strokeWidth={2.5} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onChangeTab('chat')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'chat' ? 'text-[#5046E5]' : 'text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          <MessageSquare
            className="w-5 h-5"
            strokeWidth={activeTab === 'chat' ? 2.4 : 1.9}
            fill={activeTab === 'chat' ? '#5046E5' : 'none'}
          />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">공강번개</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab('profile')}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors cursor-pointer ${
            activeTab === 'profile' ? 'text-[#5046E5]' : 'text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          <User
            className="w-5 h-5"
            strokeWidth={activeTab === 'profile' ? 2.4 : 1.9}
            fill={activeTab === 'profile' ? '#5046E5' : 'none'}
          />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">마이</span>
        </button>
      </div>
    </nav>
  );
}

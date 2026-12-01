import React from 'react';
import { Crosshair, Activity, Trophy, ShoppingBag } from 'lucide-react';

export default function BottomNav({ activeTab, onSelectTab, cartCount = 1 }) {
  const tabs = [
    {
      id: 'play',
      label: 'Play',
      icon: Crosshair,
      description: 'Simulator Bay'
    },
    {
      id: 'telemetry',
      label: 'Telemetry',
      icon: Activity,
      description: 'Ball Radar'
    },
    {
      id: 'rsg-club',
      label: 'RSG Club',
      icon: Trophy,
      description: 'Courses & Club'
    },
    {
      id: 'shop',
      label: 'Shop',
      icon: ShoppingBag,
      badge: cartCount > 0 ? cartCount : null,
      description: 'Hardware'
    }
  ];

  return (
    <nav className="flex-none relative z-40 w-full flex justify-center">
      <div className="w-full max-w-[458px] bg-[#171c26] light:bg-white border-t border-white/10 light:border-slate-900/10 px-2 sm:px-3 pt-2 pb-[max(env(safe-area-inset-bottom),18px)] sm:pb-6 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.45)] light:shadow-[0_-4px_18px_rgba(15,23,42,0.06)] transition-colors duration-300">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 cursor-pointer group flex-1 max-w-[84px] ${isActive
                ? 'text-[#ff3b30] light:text-[#e11d1d]'
                : 'text-gray-400 light:text-slate-500 hover:text-gray-200 light:hover:text-slate-800'
                }`}
            >
              {/* Active Top Glow Pill */}
              {isActive && (
                <span className="absolute -top-2 w-8 h-1 rounded-full bg-[#f61919] shadow-[0_0_12px_#f61919]" />
              )}

              {/* Icon Container with Badge */}
              <div className="relative mb-0.5">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 stroke-[2.4]' : 'group-hover:scale-105 stroke-[1.8]'}`} />

                {tab.badge && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#f61919] text-white text-[9px] font-mono font-bold flex items-center justify-center shadow-[0_0_8px_rgba(246,25,25,0.7)] ring-1 ring-[#171c26] light:ring-white">
                    {tab.badge}
                  </span>
                )}
              </div>

              {/* Label */}
              <span className={`text-[10px] uppercase tracking-wider font-semibold ${isActive ? 'font-bold text-white light:text-slate-900' : 'text-gray-400 light:text-slate-500'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

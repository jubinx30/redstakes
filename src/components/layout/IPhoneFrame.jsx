import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function IPhoneFrame({ children }) {
  const { isLight } = useTheme();

  return (
    <div
      className={`w-full h-full h-[100dvh] sm:min-h-screen sm:h-auto flex items-center justify-center p-0 sm:py-6 overflow-hidden sm:overflow-y-auto select-none relative transition-colors duration-300 ${
        isLight ? 'bg-[#f4f6fa] sm:bg-[#dce3ec]' : 'bg-[#171c26] sm:bg-[#111620]'
      }`}
    >
      {/* Main Wrapper Container */}
      <div className="relative z-10 w-full h-full sm:w-auto sm:h-auto flex flex-col items-center">
        {/* Outer Chassis */}
        <div
          className={`relative w-full h-full sm:w-[458px] sm:h-[974px] sm:max-h-[96vh] border-0 sm:border rounded-none sm:rounded-[56px] p-0 sm:p-[9px] flex flex-col transition-all overflow-hidden sm:shadow-2xl ${
            isLight
              ? 'bg-[#f4f6fa] sm:bg-[#d6dde8] sm:border-[#bcc6d4]'
              : 'bg-[#171c26] sm:bg-[#2b3140] sm:border-[#3b4254]'
          }`}
        >
          
          {/* Hardware Buttons */}
          {/* Action Button (Left Top) */}
          <div 
            className="hidden sm:block absolute -left-[3.5px] top-[120px] w-[3.5px] h-9 bg-[#363d4d] rounded-l-[2px] border-r border-[#484e62] shadow-[inset_1px_0_1px_rgba(255,255,255,0.25)]" 
            title="Action Button"
          />
          
          {/* Volume Up (Left) */}
          <div 
            className="hidden sm:block absolute -left-[3.5px] top-[170px] w-[3.5px] h-14 bg-[#363d4d] rounded-l-[2px] border-r border-[#484e62] shadow-[inset_1px_0_1px_rgba(255,255,255,0.25)]" 
            title="Volume Up"
          />
          
          {/* Volume Down (Left) */}
          <div 
            className="hidden sm:block absolute -left-[3.5px] top-[238px] w-[3.5px] h-14 bg-[#363d4d] rounded-l-[2px] border-r border-[#484e62] shadow-[inset_1px_0_1px_rgba(255,255,255,0.25)]" 
            title="Volume Down"
          />
          
          {/* Power / Siri Button (Right) */}
          <div 
            className="hidden sm:block absolute -right-[3.5px] top-[185px] w-[3.5px] h-18 bg-[#363d4d] rounded-r-[2px] border-l border-[#484e62] shadow-[inset_-1px_0_1px_rgba(255,255,255,0.25)]" 
            title="Power Button"
          />
          
          {/* Camera Control Sapphire Button (Right Lower) */}
          <div 
            className="hidden sm:block absolute -right-[2.5px] top-[330px] w-[2.5px] h-16 bg-[#313747] rounded-r-[1px] border border-[#454b5e] shadow-sm" 
            title="Camera Control Sapphire Button"
          />

          {/* OLED Screen Bezel & Container - Ultra-thin 1.15mm Micro-Bezel */}
          <div
            className={`relative w-full h-full rounded-none sm:rounded-[47px] overflow-hidden flex flex-col sm:ring-1 transition-colors duration-300 ${
              isLight
                ? 'bg-[#f4f6fa] text-slate-900 sm:ring-slate-900/15'
                : 'bg-[#171c26] text-white sm:ring-black/90'
            }`}
          >
            {/* Main App Content Viewport */}
            <div className="relative flex-1 w-full min-h-0 h-full flex flex-col overflow-hidden">
              {children}
            </div>

            {/* iOS Home Indicator Bar - Resting in bottom bezel clearance */}
            <div className="hidden sm:flex absolute bottom-1.5 left-0 right-0 z-40 justify-center pointer-events-none">
              <div className={`w-28 h-1 rounded-full backdrop-blur-sm ${isLight ? 'bg-slate-900/20' : 'bg-white/25'}`} />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

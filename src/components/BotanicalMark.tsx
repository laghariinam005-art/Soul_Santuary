import React from 'react';

export function BotanicalMark({
  className = 'w-7 h-7',
  strokeWidth = 1.3,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth={strokeWidth * 0.85} opacity="0.6" />
      <path
        d="M18 26.5C18 20.5 18 14 18 9.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M18 22.5C13.8 21.6 10.6 18.6 10.5 14C14.8 14.3 17.5 17.2 18 22.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M18 22.5C22.2 21.6 25.4 18.6 25.5 14C21.2 14.3 18.5 17.2 18 22.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M18 15.8C15.9 13.6 15.8 11 18 8.8C20.2 11 20.1 13.6 18 15.8Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArchivalBotanicalPlate({
  motif = 'gather',
  title,
}: {
  motif?: 'lantern' | 'marigold' | 'gather' | 'night' | 'silhouette';
  title: string;
}) {
  const palette: Record<typeof motif, { bg: string; fg: string; accent: string }> = {
    lantern: { bg: '#213B32', fg: '#E9E0D2', accent: '#C8A96A' },
    marigold: { bg: '#E9E0D2', fg: '#183D32', accent: '#9B7634' },
    gather: { bg: '#DFE5DA', fg: '#183D32', accent: '#85845E' },
    night: { bg: '#152F27', fg: '#F8F6F0', accent: '#A7B89F' },
    silhouette: { bg: '#DDD6C6', fg: '#244C3C', accent: '#85845E' },
  };
  const c = palette[motif];

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-8 overflow-hidden"
      style={{ backgroundColor: c.bg, color: c.fg }}
    >
      <svg
        viewBox="0 0 240 240"
        className="w-40 h-40 mb-5 opacity-80"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
        <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.45" />
        {motif === 'lantern' && (
          <>
            <path d="M106 86H134L142 138L120 156L98 138L106 86Z" stroke={c.accent} strokeWidth="1.2" />
            <path d="M120 108C124 114 125 121 120 126C115 121 116 114 120 108Z" fill={c.accent} opacity="0.7" />
            <line x1="120" y1="54" x2="120" y2="86" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          </>
        )}
        {motif === 'marigold' && (
          <>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="120"
                cy="90"
                rx="10"
                ry="22"
                stroke={c.accent}
                strokeWidth="1.1"
                transform={`rotate(${deg} 120 120)`}
              />
            ))}
            <circle cx="120" cy="120" r="10" fill={c.accent} opacity="0.5" />
          </>
        )}
        {motif === 'gather' && (
          <>
            <circle cx="120" cy="120" r="42" stroke={c.accent} strokeWidth="1" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M120 78C130 96 130 112 120 120C110 112 110 96 120 78Z"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.7"
                transform={`rotate(${deg} 120 120)`}
              />
            ))}
          </>
        )}
        {motif === 'night' && (
          <>
            <path
              d="M138 78A44 44 0 1 0 156 146A34 34 0 1 1 138 78Z"
              stroke={c.accent}
              strokeWidth="1.3"
            />
            <circle cx="92" cy="84" r="1.5" fill="currentColor" />
            <circle cx="154" cy="96" r="1.8" fill="currentColor" />
            <circle cx="108" cy="162" r="1.2" fill="currentColor" />
          </>
        )}
        {motif === 'silhouette' && (
          <>
            <path d="M52 146Q88 104 124 134T192 122" stroke="currentColor" strokeWidth="1.2" />
            <path d="M52 162Q98 140 144 158T192 152" stroke={c.accent} strokeWidth="1" />
            <circle cx="120" cy="96" r="22" stroke={c.accent} strokeWidth="1.1" />
          </>
        )}
      </svg>
      <p className="font-serif text-xl tracking-wide text-center">{title}</p>
      <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] opacity-65 text-center">
        Archive Plate · Photo Pending
      </p>
    </div>
  );
}

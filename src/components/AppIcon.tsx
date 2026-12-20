import { useState } from 'react';

interface AppIconProps {
  name: string;
  iconUrl?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-11 w-11 rounded-xl text-xs',
  md: 'h-13 w-13 rounded-2xl text-sm',
  lg: 'h-16 w-16 rounded-2xl text-base',
};

export function AppIcon({
  name,
  iconUrl,
  accentColor = '#4f5bff',
  size = 'md',
}: AppIconProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  if (iconUrl && !imgFailed) {
    return (
      <img
        src={iconUrl}
        alt={name}
        onError={() => setImgFailed(true)}
        className={`${SIZE_CLASSES[size]} shrink-0 border border-white/10 object-cover`}
      />
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} flex shrink-0 items-center justify-center border border-white/15 font-bold text-white shadow-inner`}
      style={{
        background: `linear-gradient(135deg, ${accentColor}dd 0%, ${accentColor}66 100%)`,
      }}
    >
      {initials || 'A'}
    </div>
  );
}

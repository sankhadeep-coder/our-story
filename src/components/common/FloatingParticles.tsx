import React, { useMemo } from 'react'

interface FloatingParticlesProps {
  variant?: 'petals' | 'stars' | 'rain' | 'sparkles'
  count?: number
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  variant = 'petals',
  count = 14,
}) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 96}%`,
        top: `${(i * 29 + 7) % 88}%`,
        delay: `${(i % 6) * 0.45}s`,
        duration: `${4 + (i % 4) * 1.1}s`,
        size: 6 + (i % 4) * 3,
      })),
    [count],
  )

  if (variant === 'rain') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {items.map((item) => (
          <div
            key={item.id}
            className="animate-rain absolute w-[1.5px] h-5 rounded-full bg-white/40"
            style={{
              left: item.left,
              top: '-20px',
              animationDelay: item.delay,
              animationDuration: `${0.9 + (item.id % 5) * 0.16}s`,
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
      {items.map((item) => (
        <div
          key={item.id}
          className="animate-float-slow absolute opacity-65"
          style={{
            left: item.left,
            top: item.top,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {variant === 'stars' ? (
            <svg width={item.size} height={item.size} viewBox="0 0 20 20">
              <path
                d="M10 1 L12.3 7.7 L19 10 L12.3 12.3 L10 19 L7.7 12.3 L1 10 L7.7 7.7 Z"
                fill="#FFE5A5"
              />
            </svg>
          ) : variant === 'sparkles' ? (
            <div
              className="rounded-full bg-[#FFE2B8]/70 blur-[0.5px]"
              style={{ width: item.size * 0.65, height: item.size * 0.65 }}
            />
          ) : (
            <svg width={item.size + 4} height={item.size + 4} viewBox="0 0 24 24">
              <path
                d="M12 3 C16 6, 20 12, 12 20 C4 12, 8 6, 12 3 Z"
                fill={item.id % 2 === 0 ? '#F2A3AE' : '#FAD2C0'}
                opacity="0.75"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}

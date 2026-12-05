import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock, DoorOpen, MapPin, Train } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { TouchControls } from '../common/TouchControls'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter8Props {
  photos: AlbumPhoto[]
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

interface MemoryObject {
  id: 'bench' | 'clock' | 'train' | 'platform' | 'exit'
  x: number
  label: string
  quote: string
}

const MEMORY_OBJECTS: MemoryObject[] = [
  {
    id: 'bench',
    x: 15,
    label: 'The Bench',
    quote: 'A few minutes together.',
  },
  {
    id: 'clock',
    x: 33,
    label: 'The Railway Clock',
    quote: 'Sometimes I would meet you before going to the gym because you had college.',
  },
  {
    id: 'train',
    x: 52,
    label: 'The Train',
    quote: 'Later, when our college timings started matching, we travelled on the same train.',
  },
  {
    id: 'platform',
    x: 70,
    label: 'The Platform',
    quote: 'Seeing each other before going our separate ways.',
  },
  {
    id: 'exit',
    x: 87,
    label: 'The Station Exit',
    quote: 'Sometimes we had very little time, but we still tried to meet.',
  },
]

export const Chapter8OurStation: React.FC<Chapter8Props> = ({
  photos,
  onOpenAlbum,
  onComplete,
}) => {
  const [playerX, setPlayerX] = useState(15)
  const [facing, setFacing] = useState<'left' | 'right'>('right')
  const [discovered, setDiscovered] = useState<string[]>(['bench'])
  const [activeObj, setActiveObj] = useState<MemoryObject>(MEMORY_OBJECTS[0])

  const allFound = discovered.length === MEMORY_OBJECTS.length

  const walkTo = (targetX: number) => {
    const clamped = Math.max(10, Math.min(90, targetX))
    setFacing(clamped < playerX ? 'left' : 'right')
    setPlayerX(clamped)

    const closest = MEMORY_OBJECTS.reduce((best, obj) =>
      Math.abs(obj.x - clamped) < Math.abs(best.x - clamped) ? obj : best,
    )
    if (Math.abs(closest.x - clamped) <= 11) {
      setActiveObj(closest)
      setDiscovered((prev) => (prev.includes(closest.id) ? prev : [...prev, closest.id]))
    }
  }

  const handleSceneTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    walkTo(pct)
  }

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-x-clip bg-gradient-to-b from-[#FFE6C7] via-[#F9C69F] to-[#E6979C] px-4 pb-16 pt-4 text-[#4A1A25]">
      <FloatingParticles variant="petals" count={16} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-3.5">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/80 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#8B3A4A]">
            Chapter 8 • Our Little Railway Station
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold text-[#4A1A25]">
            Where We Always Met
          </h2>
        </div>

        {/* Warmer Golden-Hour Illustrated Railway Station */}
        <div
          onClick={handleSceneTap}
          className="relative h-64 w-full cursor-pointer overflow-hidden rounded-3xl border-2 border-[#FFF1DA] bg-[#FFD9B3] shadow-xl"
        >
          <svg viewBox="0 0 380 245" className="h-full w-full">
            <defs>
              <linearGradient id="warmStationSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFBA8C" />
                <stop offset="55%" stopColor="#FFD8A8" />
                <stop offset="100%" stopColor="#FFF0D6" />
              </linearGradient>
            </defs>
            <rect width="380" height="175" fill="url(#warmStationSky)" />
            {/* Golden Glowing Sun */}
            <circle cx="190" cy="72" r="46" fill="#FFF3B8" opacity="0.65" />
            <circle cx="190" cy="72" r="28" fill="#FFE680" opacity="0.85" />

            {/* Warm Station Roof & Lanterns */}
            <polygon points="15,42 365,42 348,62 32,62" fill="#7B3442" />
            <circle cx="126" cy="84" r="12" fill="#FFFDF6" stroke="#6B2737" strokeWidth="2.5" />
            <line x1="126" y1="84" x2="126" y2="77" stroke="#6B2737" strokeWidth="1.8" />
            <line x1="126" y1="84" x2="132" y2="85" stroke="#D95D39" strokeWidth="1.5" />

            {/* Station Nameboard */}
            <rect x="150" y="68" width="96" height="22" rx="3" fill="#FFD166" stroke="#6B2737" strokeWidth="1.8" />
            <text x="198" y="83" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4A1A25">
              OUR PLACE ❤️
            </text>

            {/* Warm Platform */}
            <rect x="0" y="162" width="380" height="44" fill="#E6C9C3" />
            <rect x="0" y="198" width="380" height="5" fill="#F4C44E" />

            {/* Bench (Left) */}
            <rect x="34" y="148" width="52" height="7" rx="2" fill="#9E5245" />
            <rect x="34" y="157" width="52" height="5" rx="2" fill="#7D3E33" />

            {/* Exit Arch (Right) */}
            <path d="M318 162 L318 112 Q335 98 352 112 L352 162 Z" fill="#8B3A4A" opacity="0.85" />
            <text x="335" y="132" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#FFE5B4">
              EXIT
            </text>

            {/* Tracks */}
            <rect x="0" y="203" width="380" height="42" fill="#8C666B" />
            <line x1="0" y1="218" x2="380" y2="218" stroke="#E8D8DA" strokeWidth="2.5" />
            <line x1="0" y1="234" x2="380" y2="234" stroke="#E8D8DA" strokeWidth="2.5" />
          </svg>

          {/* Passing Train */}
          <div className="animate-train-pass pointer-events-none absolute bottom-[22px] left-0 flex items-end gap-1 opacity-90">
            {[0, 1, 2].map((car) => (
              <div
                key={car}
                className="flex h-9 w-24 items-center justify-around rounded-sm border border-[#5C2235] bg-[#A44354] px-1.5"
              >
                <div className="h-3 w-4 rounded-xs bg-[#FFF0C2]" />
                <div className="h-3 w-4 rounded-xs bg-[#FFF0C2]" />
                <div className="h-3 w-4 rounded-xs bg-[#FFF0C2]" />
              </div>
            ))}
          </div>

          {/* 5 Memory Object Markers */}
          {MEMORY_OBJECTS.map((obj, idx) => {
            const isFound = discovered.includes(obj.id)
            const isCurrent = activeObj.id === obj.id
            return (
              <button
                key={obj.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  walkTo(obj.x)
                }}
                style={{ left: `${obj.x}%` }}
                className={`absolute top-3 -translate-x-1/2 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-md transition active:scale-90 ${
                  isCurrent
                    ? 'bg-[#6B2737] text-white ring-2 ring-[#FFE5B4]'
                    : isFound
                      ? 'bg-white/95 text-[#6B2737]'
                      : 'bg-[#FFD166] text-[#4A1A25] animate-bounce'
                }`}
              >
                {idx + 1}
              </button>
            )
          })}

          {/* Both Characters walking along their favourite station */}
          <motion.div
            animate={{ left: `${playerX}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="pointer-events-none absolute bottom-9 flex -translate-x-1/2 items-end"
          >
            <HerCharacter mood="happy" outfit="casual" facing={facing} className="h-24 w-16" />
            <HimCharacter mood="happy" outfit="casual" facing={facing} className="-ml-4 h-24 w-16" />
          </motion.div>
        </div>

        {/* Touch Controls */}
        <div className="rounded-2xl bg-white/90 px-3 py-2 shadow-md">
          <TouchControls
            onMoveLeft={() => walkTo(playerX - 18)}
            onMoveRight={() => walkTo(playerX + 18)}
            hint={`Discovered ${discovered.length}/5 station memories`}
          />
        </div>

        {/* 5 Memory Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {MEMORY_OBJECTS.map((obj) => {
            const found = discovered.includes(obj.id)
            const active = activeObj.id === obj.id
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => walkTo(obj.x)}
                className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                  active
                    ? 'bg-[#6B2737] text-white'
                    : found
                      ? 'bg-white/90 text-[#6B2737]'
                      : 'bg-white/50 text-[#7D4D58]'
                }`}
              >
                {found && <CheckCircle2 className="h-3 w-3" />}
                <span>{obj.label}</span>
              </button>
            )
          })}
        </div>

        {/* Active Memory Quote Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeObj.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-3xl border border-[#ECC3CB] bg-white/95 p-4 text-center shadow-lg"
          >
            <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#FCE8EC] text-[#6B2737]">
              {activeObj.id === 'clock' ? (
                <Clock className="h-4 w-4" />
              ) : activeObj.id === 'train' ? (
                <Train className="h-4 w-4" />
              ) : activeObj.id === 'exit' ? (
                <DoorOpen className="h-4 w-4" />
              ) : (
                <MapPin className="h-4 w-4" />
              )}
            </div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#9A4B5C]">
              {activeObj.label}
            </p>
            <p className="mt-1.5 font-hand text-2xl leading-snug text-[#4A1A25]">
              &ldquo;{activeObj.quote}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Completion Reveal */}
        {allFound && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 rounded-3xl border border-[#ECC3CB] bg-white/95 p-5 text-center shadow-xl"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A4B5C]">
              All 5 Station Memories Found ✨
            </p>
            <p className="font-hand text-2xl leading-relaxed text-[#4A1A25]">
              &ldquo;A place where I once failed to notice you, even though you saw me almost every
              day, eventually became the place where I looked forward to seeing you.&rdquo;
            </p>

            <ChapterPhotoSnippet
              chapterId="ch8"
              photos={photos}
              label="Our Station Routine"
              onOpenAlbum={onOpenAlbum}
            />

            <button
              type="button"
              onClick={onComplete}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#6B2737] to-[#A64253] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-lg active:scale-[0.98]"
            >
              <span>Enter the Final Chapter</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

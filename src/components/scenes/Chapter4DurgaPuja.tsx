import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Flower2, Heart, Sparkles } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter, type HimMood } from '../common/Characters'
import { TouchControls } from '../common/TouchControls'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter4Props {
  photos: AlbumPhoto[]
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

interface PujaEvent {
  id: 'walk' | 'os' | 'flowers' | 'hands'
  x: number
  title: string
}

const PUJA_EVENTS: PujaEvent[] = [
  { id: 'walk', x: 18, title: '1. The First Walk' },
  { id: 'os', x: 42, title: '2. The Real Me' },
  { id: 'flowers', x: 66, title: '3. Flower Stall' },
  { id: 'hands', x: 86, title: '4. Holding Hands' },
]

const OS_FUNCTIONS: {
  id: 'laughing' | 'angry' | 'hungry' | 'sleepy'
  emoji: string
  label: string
  mood: HimMood
  msg: string
}[] = [
  {
    id: 'laughing',
    emoji: '😂',
    label: 'Laughing',
    mood: 'laughing',
    msg: 'I laugh at almost everything and make stupid jokes even when nothing funny happened!',
  },
  {
    id: 'angry',
    emoji: '😤',
    label: 'Getting angry',
    mood: 'angry',
    msg: 'Occasionally gets grumpy, though usually just needs one look at you to calm down.',
  },
  {
    id: 'hungry',
    emoji: '😋',
    label: 'Hungry',
    mood: 'hungry',
    msg: 'Always scanning nearby pandal food stalls — puchka, rolls, anything!',
  },
  {
    id: 'sleepy',
    emoji: '😴',
    label: 'Sleepy',
    mood: 'sleepy',
    msg: 'Operating at 12% battery whenever it gets late, unless talking to you.',
  },
]

const FLOWERS = [
  { name: 'Red Rose', color: '#D62839', note: 'Classic & heartfelt' },
  { name: 'Mogra (Jasmine)', color: '#FFFDF7', note: 'Fragrant Kolkata evening' },
  { name: 'Marigold', color: '#F77F00', note: 'Festive Pujo glow' },
  { name: 'Pink Lotus', color: '#F2849E', note: 'Soft & sweet like you' },
]

export const Chapter4DurgaPuja: React.FC<Chapter4Props> = ({
  photos,
  onOpenAlbum,
  onComplete,
}) => {
  const [playerX, setPlayerX] = useState(18)
  const [facing, setFacing] = useState<'left' | 'right'>('right')
  const [activeEvent, setActiveEvent] = useState<'walk' | 'os' | 'flowers' | 'hands'>('walk')
  const [doneEvents, setDoneEvents] = useState<string[]>(['walk'])
  const [osMood, setOsMood] = useState<(typeof OS_FUNCTIONS)[number] | null>(null)
  const [selectedFlower, setSelectedFlower] = useState<(typeof FLOWERS)[number] | null>(null)
  const [handsHeld, setHandsHeld] = useState(false)

  const moveTo = (targetX: number) => {
    const clamped = Math.max(10, Math.min(88, targetX))
    setFacing(clamped < playerX ? 'left' : 'right')
    setPlayerX(clamped)

    const closest = PUJA_EVENTS.reduce((best, ev) =>
      Math.abs(ev.x - clamped) < Math.abs(best.x - clamped) ? ev : best,
    )
    if (Math.abs(closest.x - clamped) <= 13) {
      setActiveEvent(closest.id)
      setDoneEvents((prev) => (prev.includes(closest.id) ? prev : [...prev, closest.id]))
    }
  }

  const handleSceneTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    moveTo(pct)
  }

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#4B1628] via-[#8B2B3F] to-[#E58A54] px-4 pb-24 pt-4 text-[#FFF7EE]">
      <FloatingParticles variant="sparkles" count={16} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-3.5">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#FFE0A6]">
            Chapter 4 • 19th October
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold text-white">
            Our First Durga Puja Together
          </h2>
        </div>

        {/* Interactive Kolkata Durga Puja Pandal 2D World */}
        <div
          onClick={handleSceneTap}
          className="relative h-64 w-full cursor-pointer overflow-hidden rounded-3xl border-2 border-[#F4C15D]/60 bg-[#3B1020] shadow-2xl"
        >
          <svg viewBox="0 0 380 245" className="h-full w-full">
            <defs>
              <linearGradient id="pujaSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#26102A" />
                <stop offset="60%" stopColor="#6A243C" />
                <stop offset="100%" stopColor="#D6764E" />
              </linearGradient>
            </defs>
            <rect width="380" height="190" fill="url(#pujaSky)" />

            {/* Festive Fairy Light Strings */}
            <path d="M0 18 Q95 45 190 18 Q285 45 380 18" fill="none" stroke="#FFD166" strokeWidth="1.5" strokeDasharray="3 4" />
            <path d="M0 32 Q95 56 190 32 Q285 56 380 32" fill="none" stroke="#FF9F68" strokeWidth="1.5" strokeDasharray="2 5" />
            {[25, 65, 110, 155, 200, 245, 290, 340].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy={i % 2 === 0 ? 30 : 40}
                r="2.8"
                fill={i % 2 === 0 ? '#FFE58F' : '#FF758F'}
              />
            ))}

            {/* Ornate Pandal Structure in Center */}
            <path d="M115 178 L115 88 Q190 36 265 88 L265 178 Z" fill="#9E2A3B" stroke="#F4C15D" strokeWidth="3" />
            <path d="M140 178 L140 105 Q190 66 240 105 L240 178 Z" fill="#6E1828" stroke="#FFD166" strokeWidth="2" />
            {/* Chandelier glow inside Pandal */}
            <circle cx="190" cy="108" r="22" fill="#FFE699" opacity="0.28" />
            <polygon points="182,78 198,78 190,94" fill="#FFD166" />
            {/* Marigold Garlands */}
            <path d="M118 92 Q154 112 190 92 Q226 112 262 92" fill="none" stroke="#F77F00" strokeWidth="5" strokeLinecap="round" />

            {/* Food Stall (Left) */}
            <rect x="14" y="128" width="66" height="50" fill="#7F3443" stroke="#F4C15D" strokeWidth="1.5" />
            <polygon points="8,128 86,128 78,112 16,112" fill="#E76F51" />
            <text x="47" y="124" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#FFF">
              PHUCHKA
            </text>

            {/* Flower Stall (Right) */}
            <rect x="296" y="128" width="70" height="50" fill="#7F3443" stroke="#F4C15D" strokeWidth="1.5" />
            <polygon points="290,128 372,128 364,112 298,112" fill="#F4A261" />
            <text x="331" y="124" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#4A1A25">
              FLOWERS
            </text>
            <circle cx="312" cy="148" r="5" fill="#D62839" />
            <circle cx="326" cy="148" r="5" fill="#F77F00" />
            <circle cx="340" cy="148" r="5" fill="#FFF" />
            <circle cx="354" cy="148" r="5" fill="#F2849E" />

            {/* Festive Crowd Silhouettes */}
            <g opacity="0.32" fill="#2A0B16">
              <circle cx="95" cy="154" r="5" />
              <rect x="90" y="160" width="10" height="18" rx="3" />
              <circle cx="280" cy="152" r="5" />
              <rect x="275" y="158" width="10" height="20" rx="3" />
            </g>

            {/* Pandal Promenade Ground */}
            <rect x="0" y="178" width="380" height="67" fill="#5D2434" />
            <line x1="0" y1="180" x2="380" y2="180" stroke="#F4C15D" strokeWidth="2" opacity="0.6" />
          </svg>

          {/* Interactive Event Pins along the Promenade */}
          {PUJA_EVENTS.map((ev, idx) => {
            const isActive = activeEvent === ev.id
            const isDone = doneEvents.includes(ev.id)
            return (
              <button
                key={ev.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  moveTo(ev.x)
                }}
                style={{ left: `${ev.x}%` }}
                className={`absolute top-3 -translate-x-1/2 rounded-full px-2 py-1 text-[10px] font-bold shadow-md transition active:scale-90 ${
                  isActive
                    ? 'bg-[#FFD166] text-[#4A1A25] ring-2 ring-white'
                    : isDone
                      ? 'bg-[#6B2737]/90 text-[#FFE5A5]'
                      : 'bg-white/90 text-[#5B2331]'
                }`}
              >
                {idx + 1}
              </button>
            )
          })}

          {/* Characters walking together along the Pandal */}
          <motion.div
            animate={{ left: `${playerX}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="pointer-events-none absolute bottom-3 flex -translate-x-1/2 items-end"
          >
            <HimCharacter
              mood={activeEvent === 'os' && osMood ? osMood.mood : activeEvent === 'hands' && !handsHeld ? 'nervous' : 'happy'}
              outfit="puja"
              facing={facing}
              holdingFlower={!selectedFlower ? null : selectedFlower.color}
              className="h-24 w-16"
            />
            <HerCharacter
              mood={handsHeld ? 'blushing' : 'happy'}
              outfit="puja"
              facing={facing}
              holdingFlower={selectedFlower ? selectedFlower.color : null}
              className="-ml-4 h-24 w-16"
            />
          </motion.div>
        </div>

        {/* Mobile Touch Controls */}
        <div className="rounded-2xl bg-white/90 px-3 py-2 text-[#4A1A25] shadow-md">
          <TouchControls
            onMoveLeft={() => moveTo(playerX - 18)}
            onMoveRight={() => moveTo(playerX + 18)}
            hint="Walk around the pandal or tap markers 1–4 above"
          />
        </div>

        {/* Event Pills Progress */}
        <div className="grid grid-cols-4 gap-1.5">
          {PUJA_EVENTS.map((ev) => {
            const active = activeEvent === ev.id
            const done = doneEvents.includes(ev.id)
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => moveTo(ev.x)}
                className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-bold transition ${
                  active
                    ? 'bg-[#FFD166] text-[#4A1A25]'
                    : done
                      ? 'bg-white/25 text-white'
                      : 'bg-white/10 text-white/75'
                }`}
              >
                {done && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                <span className="truncate">{ev.title.split('. ')[1]}</span>
              </button>
            )
          })}
        </div>

        {/* Active Event Card */}
        <AnimatePresence mode="wait">
          {activeEvent === 'walk' && (
            <motion.div
              key="ev-walk"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-white/20 bg-[#2C101B]/85 p-4 text-center shadow-xl backdrop-blur-md"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFD166]">
                Event 1 • The First Walk
              </p>
              <p className="mt-2 font-hand text-2xl text-[#FFF3E6]">
                &ldquo;Our first proper outing together during Durga Puja.&rdquo;
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                You came with your sister, two of your friends, and a brother. We walked around,
                talked, and soaked in the festive Kolkata lights together.
              </p>
              <button
                type="button"
                onClick={() => moveTo(42)}
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-[#FFD166] px-4 py-2 text-xs font-bold text-[#4A1A25]"
              >
                Walk to Event 2 <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}

          {activeEvent === 'os' && (
            <motion.div
              key="ev-os"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-white/20 bg-[#2C101B]/85 p-4 shadow-xl backdrop-blur-md"
            >
              <p className="text-center text-[11px] font-bold uppercase tracking-widest text-[#FFD166]">
                Event 2 • The Real Me
              </p>
              <p className="mt-1.5 text-center text-sm text-[#FFF3E6]">
                &ldquo;Apparently, the guy who looked serious and intimidating at the gym was
                actually someone whose operating system had only four functions.&rdquo;
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {OS_FUNCTIONS.map((fn) => (
                  <button
                    key={fn.id}
                    type="button"
                    onClick={() => setOsMood(fn)}
                    className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-left text-xs font-bold transition active:scale-95 ${
                      osMood?.id === fn.id
                        ? 'bg-[#FFD166] text-[#4A1A25]'
                        : 'bg-white/12 text-white hover:bg-white/20'
                    }`}
                  >
                    <span className="text-lg">{fn.emoji}</span>
                    <span>{fn.label}</span>
                  </button>
                ))}
              </div>

              {osMood && (
                <motion.p
                  key={osMood.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-2xl bg-white/10 p-3 text-center font-hand text-xl text-[#FFE8D2]"
                >
                  {osMood.msg}
                </motion.p>
              )}

              <button
                type="button"
                onClick={() => moveTo(66)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FFD166] py-2.5 text-xs font-bold text-[#4A1A25]"
              >
                Walk to the Flower Stall <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}

          {activeEvent === 'flowers' && (
            <motion.div
              key="ev-flowers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-white/20 bg-[#2C101B]/85 p-4 text-center shadow-xl backdrop-blur-md"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFD166]">
                Event 3 • The Flowers
              </p>
              <p className="mt-1 text-sm text-[#FFF3E6]">
                Choose a flower from the stall:
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {FLOWERS.map((fl) => {
                  const chosen = selectedFlower?.name === fl.name
                  return (
                    <button
                      key={fl.name}
                      type="button"
                      onClick={() => setSelectedFlower(fl)}
                      className={`flex items-center gap-2 rounded-2xl border p-2.5 text-left text-xs transition active:scale-95 ${
                        chosen
                          ? 'border-[#FFD166] bg-[#FFD166] text-[#4A1A25]'
                          : 'border-white/20 bg-white/10 text-white'
                      }`}
                    >
                      <Flower2 className="h-4 w-4 shrink-0" style={{ color: chosen ? '#6B2737' : fl.color }} />
                      <div>
                        <p className="font-bold">{fl.name}</p>
                        <p className={`text-[10px] ${chosen ? 'text-[#5C2B36]' : 'text-white/75'}`}>
                          {fl.note}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {selectedFlower && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-3 rounded-2xl bg-white/12 p-3"
                >
                  <p className="font-hand text-2xl text-[#FFE5B4]">
                    &ldquo;I also gave you flowers that day.&rdquo;
                  </p>
                </motion.div>
              )}

              <button
                type="button"
                onClick={() => moveTo(86)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FFD166] py-2.5 text-xs font-bold text-[#4A1A25]"
              >
                Walk to the Quiet Corner <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}

          {activeEvent === 'hands' && (
            <motion.div
              key="ev-hands"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3.5 rounded-3xl border border-[#FFD166]/45 bg-[#2A0F1A]/92 p-5 text-center shadow-2xl backdrop-blur-md"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFD166]">
                Event 4 • Holding Hands
              </p>

              {/* Interactive Close-up Hands Animation */}
              <div className="relative mx-auto flex h-28 w-full max-w-[290px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#49192A] to-[#290E18] border border-white/15">
                {handsHeld && (
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 0.45 }}
                    className="absolute h-24 w-24 rounded-full bg-[#FFD166] blur-xl"
                  />
                )}
                <svg viewBox="0 0 220 90" className="relative z-10 h-24 w-56">
                  {/* Left Hand (His) */}
                  <motion.g
                    animate={{ x: handsHeld ? 26 : 0 }}
                    transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                  >
                    <path
                      d="M10 52 L65 52 C74 52, 78 44, 72 40 L55 38 L74 36 C80 35, 80 42, 75 45 L78 52 C82 58, 72 64, 62 64 L10 64 Z"
                      fill="#EAC0A2"
                    />
                    {/* Nervous sweat drop before holding */}
                    {!handsHeld && (
                      <motion.path
                        animate={{ y: [0, 5, 0], opacity: [0.9, 0.4, 0.9] }}
                        transition={{ repeat: Infinity, duration: 1.4 }}
                        d="M58 24 C61 29, 61 33, 58 34 C55 33, 55 29, 58 24 Z"
                        fill="#8CD2F4"
                      />
                    )}
                  </motion.g>

                  {/* Right Hand (Hers) */}
                  <motion.g
                    animate={{ x: handsHeld ? -26 : 0 }}
                    transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                  >
                    <path
                      d="M210 52 L155 52 C146 52, 142 44, 148 40 L165 38 L146 36 C140 35, 140 42, 145 45 L142 52 C138 58, 148 64, 158 64 L210 64 Z"
                      fill="#F7D2B7"
                    />
                  </motion.g>

                  {handsHeld && (
                    <motion.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.25 }}
                    >
                      <Heart x="100" y="16" width="20" height="20" fill="#FF758F" stroke="none" />
                    </motion.g>
                  )}
                </svg>
              </div>

              {!handsHeld ? (
                <>
                  <p className="text-sm text-[#FFE5D6]">
                    &ldquo;I was so nervous that my palms literally started sweating.&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setHandsHeld(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F4A261] to-[#E63946] py-3.5 text-xs font-bold tracking-widest uppercase text-white shadow-lg animate-pulse-soft active:scale-[0.98]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>[ HOLD HIS HAND ]</span>
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="font-hand text-2xl leading-relaxed text-[#FFEAD9]">
                    &ldquo;I didn&apos;t even know how to do something as simple as hold your hand.
                    <br />
                    <br />
                    But somehow, I did it.
                    <br />
                    <br />
                    And I cannot explain how good that feeling was.&rdquo;
                  </p>

                  <div className="text-[#3B1F27]">
                    <ChapterPhotoSnippet
                      chapterId="ch4"
                      photos={photos}
                      label="Durga Puja Memory"
                      onOpenAlbum={onOpenAlbum}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={onComplete}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-xs font-bold tracking-widest uppercase text-[#5C2235] shadow-lg active:scale-[0.98]"
                  >
                    <span>Continue to Chapter 5</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

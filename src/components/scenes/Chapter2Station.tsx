import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { SecretSpot } from '../common/SecretSpot'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter2Props {
  discoveredSecrets: string[]
  photos: AlbumPhoto[]
  onDiscoverSecret: (id: string) => void
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

type Stage = 'explore' | 'chat' | 'meeting'

export const Chapter2Station: React.FC<Chapter2Props> = ({
  discoveredSecrets,
  photos,
  onDiscoverSecret,
  onOpenAlbum,
  onComplete,
}) => {
  const [stage, setStage] = useState<Stage>('explore')
  const [foundSpots, setFoundSpots] = useState<string[]>([])
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [choicePicked, setChoicePicked] = useState<string | null>(null)
  const [meetingPhase, setMeetingPhase] = useState<'approach' | 'talking' | 'parting'>('approach')

  const handleInspect = (id: string, note: string) => {
    setActiveNote(note)
    if (!foundSpots.includes(id)) {
      setFoundSpots((prev) => [...prev, id])
    }
  }

  const startMeeting = () => {
    setStage('meeting')
    setMeetingPhase('approach')
    setTimeout(() => setMeetingPhase('talking'), 900)
  }

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-x-clip bg-gradient-to-b from-[#FCE0C0] via-[#F3B796] to-[#DC8A94] px-4 pb-16 pt-4 text-[#4A1A25]">
      <FloatingParticles variant="petals" count={10} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/75 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#7B3442]">
            Chapter 2 • The Railway Station
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold text-[#4A1A25]">
            The Girl I Never Noticed
          </h2>
        </div>

        {/* Interactive 2D Illustrated Indian Railway Station */}
        <div className="relative h-64 w-full overflow-hidden rounded-3xl border border-[#D89B96] bg-[#F7C29E] shadow-xl">
          <svg viewBox="0 0 380 245" className="h-full w-full">
            <defs>
              <linearGradient id="stationSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5A07D" />
                <stop offset="60%" stopColor="#F8C89E" />
                <stop offset="100%" stopColor="#FFE4C2" />
              </linearGradient>
            </defs>
            <rect width="380" height="175" fill="url(#stationSky)" />

            {/* Warm Sunset */}
            <circle cx="305" cy="64" r="28" fill="#FFF0B8" opacity="0.75" />

            {/* Distant City & Overhead Station Shed */}
            <path d="M0 140 L35 120 L75 135 L130 118 L200 138 L270 124 L380 138 L380 155 L0 155 Z" fill="#C78A88" opacity="0.45" />
            <polygon points="15,48 365,48 345,68 35,68" fill="#6B3744" />
            <rect x="65" y="68" width="8" height="115" fill="#7D4956" />
            <rect x="307" y="68" width="8" height="115" fill="#7D4956" />

            {/* Yellow Indian Station Nameboard */}
            <rect x="135" y="75" width="110" height="24" rx="3" fill="#FFD166" stroke="#5C2B36" strokeWidth="2" />
            <text x="190" y="91" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#4A1A25">
              OUR STATION
            </text>

            {/* Hanging Railway Clock */}
            <line x1="112" y1="68" x2="112" y2="85" stroke="#4A1A25" strokeWidth="2.5" />
            <circle cx="112" cy="96" r="14" fill="#FFF9F0" stroke="#5C2B36" strokeWidth="3" />
            <line x1="112" y1="96" x2="112" y2="88" stroke="#4A1A25" strokeWidth="2" strokeLinecap="round" />
            <line x1="112" y1="96" x2="119" y2="98" stroke="#C83E4D" strokeWidth="1.8" strokeLinecap="round" />

            {/* Distant Walking Silhouettes */}
            <g opacity="0.35" fill="#5B2C39">
              <circle cx="155" cy="144" r="4" />
              <rect x="152" y="148" width="6" height="14" rx="2" />
              <circle cx="242" cy="145" r="3.5" />
              <rect x="239" y="149" width="6" height="13" rx="2" />
            </g>

            {/* Platform Ground & Yellow Safety Line */}
            <rect x="0" y="162" width="380" height="44" fill="#D5B8B4" />
            <rect x="0" y="198" width="380" height="5" fill="#F4C44E" />

            {/* Station Bench */}
            <rect x="225" y="146" width="64" height="8" rx="2" fill="#8C4A3E" />
            <rect x="225" y="156" width="64" height="6" rx="2" fill="#70382E" />
            <rect x="231" y="162" width="5" height="12" fill="#4A1A25" />
            <rect x="278" y="162" width="5" height="12" fill="#4A1A25" />

            {/* Train Tracks */}
            <rect x="0" y="203" width="380" height="42" fill="#7A5A60" />
            <line x1="0" y1="216" x2="380" y2="216" stroke="#C6B4B8" strokeWidth="2.5" />
            <line x1="0" y1="232" x2="380" y2="232" stroke="#C6B4B8" strokeWidth="2.5" />
          </svg>

          {/* Moving Train in Background */}
          <div className="animate-train-pass pointer-events-none absolute bottom-[22px] left-0 flex items-end gap-1">
            {[0, 1, 2].map((car) => (
              <div
                key={car}
                className="flex h-10 w-24 items-center justify-around rounded-sm border border-[#4A1A25] bg-[#8B3A4A] px-1.5 shadow-sm"
              >
                <div className="h-3.5 w-4 rounded-xs bg-[#FFE5B4]/85" />
                <div className="h-3.5 w-4 rounded-xs bg-[#FFE5B4]/85" />
                <div className="h-3.5 w-4 rounded-xs bg-[#FFE5B4]/85" />
              </div>
            ))}
          </div>

          {/* Characters on Platform depending on Stage */}
          {stage !== 'meeting' ? (
            <>
              <div className="pointer-events-none absolute bottom-10 left-5">
                <HimCharacter mood="happy" outfit="casual" facing="right" className="h-24 w-16" />
              </div>
              <div className="pointer-events-none absolute bottom-10 right-7 opacity-90">
                <HerCharacter mood="curious" outfit="casual" facing="left" className="h-24 w-16" />
              </div>
            </>
          ) : (
            <>
              <motion.div
                animate={{
                  left:
                    meetingPhase === 'approach'
                      ? '18%'
                      : meetingPhase === 'talking'
                        ? '35%'
                        : '10%',
                }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-10"
              >
                <HimCharacter
                  mood="happy"
                  outfit="casual"
                  facing={meetingPhase === 'parting' ? 'left' : 'right'}
                  className="h-24 w-16"
                />
              </motion.div>
              <motion.div
                animate={{
                  right:
                    meetingPhase === 'approach'
                      ? '18%'
                      : meetingPhase === 'talking'
                        ? '35%'
                        : '10%',
                }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-10"
              >
                <HerCharacter
                  mood="happy"
                  outfit="casual"
                  facing={meetingPhase === 'parting' ? 'right' : 'left'}
                  className="h-24 w-16"
                />
              </motion.div>

              {meetingPhase === 'talking' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute left-1/2 top-16 -translate-x-1/2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#6B2737] shadow-md"
                >
                  &ldquo;Hey! You really are here!&rdquo; 💬
                </motion.div>
              )}
            </>
          )}

          {/* Interactive Hotspots during Explore stage */}
          {stage === 'explore' && (
            <>
              <button
                type="button"
                onClick={() =>
                  handleInspect(
                    'clock',
                    'You used to see me almost every day, but I had absolutely no idea you were there.',
                  )
                }
                className={`absolute left-[84px] top-[76px] flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-md transition active:scale-90 ${
                  foundSpots.includes('clock')
                    ? 'bg-[#6B2737] text-white'
                    : 'bg-white/95 text-[#6B2737] ring-2 ring-[#F4A261]'
                }`}
              >
                <Clock className="h-3 w-3" /> Clock
              </button>

              <button
                type="button"
                onClick={() => handleInspect('bench', 'One day, I finally noticed you.')}
                className={`absolute right-[78px] bottom-[84px] flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-md transition active:scale-90 ${
                  foundSpots.includes('bench')
                    ? 'bg-[#6B2737] text-white'
                    : 'bg-white/95 text-[#6B2737] ring-2 ring-[#F4A261]'
                }`}
              >
                <MapPin className="h-3 w-3" /> Bench
              </button>
            </>
          )}

          {/* Secret Heart Surprise */}
          <SecretSpot
            secretId="secret-ch2-heart"
            discovered={discoveredSecrets.includes('secret-ch2-heart')}
            onDiscover={onDiscoverSecret}
            className="absolute left-4 top-4"
            label="Hidden station heart"
          />
        </div>

        {/* Lower Stage Interactive Cards */}
        <AnimatePresence mode="wait">
          {stage === 'explore' && (
            <motion.div
              key="explore-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-[#ECC3CB] bg-white/92 p-4 shadow-lg"
            >
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9A4B5C]">
                <span>Explore the Platform</span>
                <span>{foundSpots.length}/2 Discovered</span>
              </div>

              {activeNote ? (
                <p className="mt-2.5 rounded-2xl bg-[#FFF4F6] p-3 font-hand text-xl leading-snug text-[#5A2331]">
                  &ldquo;{activeNote}&rdquo;
                </p>
              ) : (
                <p className="mt-2 text-sm text-[#5C2B36]">
                  Tap the <span className="font-bold">Railway Clock</span> and the{' '}
                  <span className="font-bold">Station Bench</span> on the platform to uncover what
                  happened here.
                </p>
              )}

              {foundSpots.includes('clock') && foundSpots.includes('bench') && (
                <button
                  type="button"
                  onClick={() => setStage('chat')}
                  className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Text After Noticing You</span>
                </button>
              )}
            </motion.div>
          )}

          {stage === 'chat' && (
            <motion.div
              key="station-chat"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-[#ECC3CB] bg-white/95 p-4 shadow-xl space-y-3"
            >
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-xs bg-[#6B2737] px-3.5 py-2.5 text-sm text-white">
                <p className="text-[10px] opacity-75">Me</p>
                <p>&ldquo;I think I saw you at the station.&rdquo;</p>
              </div>

              <div className="max-w-[85%] rounded-2xl rounded-tl-xs bg-[#FCE8EC] px-3.5 py-2.5 text-sm text-[#4A1A25]">
                <p className="text-[10px] font-bold text-[#8B3A4A]">Sayantika</p>
                <p className="font-medium">
                  &ldquo;I see you every day. You&apos;re the one who ignores me!&rdquo;
                </p>
              </div>

              {!choicePicked ? (
                <div className="pt-1">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#8B3A4A]">
                    How did I respond?
                  </p>
                  <div className="space-y-2">
                    {[
                      'I genuinely had no idea you were there!',
                      'Wait, seriously?! I never ignored you on purpose!',
                      'I was totally zoned out on the platform...',
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setChoicePicked(opt)}
                        className="w-full rounded-xl border border-[#E5C1C8] bg-[#FFF8F6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#5C2B36] transition active:scale-[0.98]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-3 rounded-2xl bg-[#FFF4F6] p-3.5 text-sm text-[#4A1A25]"
                >
                  <p>
                    I was genuinely confused! I told you that it was probably the first time I had
                    actually noticed you and that I had never intentionally ignored you.
                  </p>
                  <button
                    type="button"
                    onClick={startMeeting}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-3 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
                  >
                    <span>The Very Next Day...</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {stage === 'meeting' && (
            <motion.div
              key="meeting-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 rounded-3xl border border-[#ECC3CB] bg-white/95 p-5 text-center shadow-xl"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A4B5C]">
                Our First Station Hello
              </p>
              <p className="text-sm leading-relaxed text-[#5C2B36]">
                The next day, I saw you standing there at the station! We finally talked in person
                for a couple of minutes before going our separate ways.
              </p>

              {meetingPhase === 'talking' && (
                <button
                  type="button"
                  onClick={() => setMeetingPhase('parting')}
                  className="w-full rounded-xl bg-[#FCE8EC] py-2.5 text-xs font-bold text-[#6B2737] active:scale-95"
                >
                  Watch Us Walk Our Ways
                </button>
              )}

              <p className="font-hand text-2xl leading-snug text-[#4A1A25]">
                &ldquo;Funny how the place where I once failed to notice you eventually became the
                place where I looked forward to seeing you.&rdquo;
              </p>

              <ChapterPhotoSnippet
                chapterId="ch2"
                photos={photos}
                label="Station Memories"
                onOpenAlbum={onOpenAlbum}
              />

              <button
                type="button"
                onClick={onComplete}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-md active:scale-[0.98]"
              >
                <span>Continue to Chapter 3</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

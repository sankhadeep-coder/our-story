import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Camera, CheckCheck, Lock, Smartphone, Unlock } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HimCharacter } from '../common/Characters'
import { SecretSpot } from '../common/SecretSpot'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter1Props {
  discoveredSecrets: string[]
  photos: AlbumPhoto[]
  onDiscoverSecret: (id: string) => void
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

type Stage = 'room' | 'chat' | 'instagram' | 'profile-reveal' | 'choose-hi' | 'hi-reveal'

export const Chapter1Bedroom: React.FC<Chapter1Props> = ({
  discoveredSecrets,
  photos,
  onDiscoverSecret,
  onOpenAlbum,
  onComplete,
}) => {
  const [stage, setStage] = useState<Stage>('room')
  const [chatStep, setChatStep] = useState(1)
  const [pickedOption, setPickedOption] = useState<string | null>(null)

  const handleGuess = (word: string) => {
    setPickedOption(word)
    setStage('hi-reveal')
  }

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#FFE6CE] via-[#F9CBB9] to-[#EFA6AE] px-4 pb-24 pt-4 text-[#4A1A25]">
      <FloatingParticles variant="sparkles" count={12} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        {/* Chapter Header */}
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/75 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#8B3A4A]">
            Chapter 1 • 5th August
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold leading-tight text-[#4A1A25]">
            The Message That Started Everything
          </h2>
        </div>

        {/* Interactive 2D Illustrated Bedroom Scene */}
        <div className="relative h-60 w-full overflow-hidden rounded-3xl border border-[#E7B6BE] bg-[#FDE4CF] shadow-lg">
          <svg viewBox="0 0 380 230" className="h-full w-full">
            {/* Wall & Sunlight Beam */}
            <rect width="380" height="230" fill="#FCE2C9" />
            <polygon points="210,20 350,20 270,230 95,230" fill="rgba(255,232,179,0.55)" />

            {/* Window */}
            <rect x="210" y="20" width="125" height="95" rx="6" fill="#FFB997" stroke="#9C5B4B" strokeWidth="4" />
            <line x1="272" y1="20" x2="272" y2="115" stroke="#9C5B4B" strokeWidth="3" />
            <line x1="210" y1="68" x2="335" y2="68" stroke="#9C5B4B" strokeWidth="3" />
            {/* Sunset glow inside window */}
            <circle cx="298" cy="48" r="18" fill="#FFE8A3" opacity="0.85" />

            {/* Potted Flower on Sill */}
            <rect x="224" y="102" width="18" height="14" rx="2" fill="#C66B53" />
            <line x1="233" y1="102" x2="233" y2="88" stroke="#4D7C4D" strokeWidth="2.5" />
            <circle cx="233" cy="86" r="6" fill="#F2849E" />

            {/* Bookshelf / Wall Frame */}
            <rect x="30" y="34" width="66" height="52" rx="4" fill="#FFF7EE" stroke="#B67B6B" strokeWidth="3" />
            <circle cx="63" cy="57" r="11" fill="#F4A261" opacity="0.65" />
            <path d="M44 74 Q63 58 82 74" fill="none" stroke="#8B3A4A" strokeWidth="2.5" />

            {/* Wooden Desk */}
            <rect x="24" y="156" width="332" height="16" rx="4" fill="#A4634D" />
            <rect x="44" y="172" width="14" height="58" fill="#824A37" />
            <rect x="322" y="172" width="14" height="58" fill="#824A37" />

            {/* Stack of Books */}
            <rect x="42" y="142" width="54" height="14" rx="2" fill="#8B3A4A" />
            <rect x="48" y="130" width="44" height="12" rx="2" fill="#E07A5F" />

            {/* Warm Desk Lamp */}
            <rect x="295" y="148" width="28" height="8" rx="3" fill="#6B2737" />
            <path d="M309 148 L309 115 L292 108" fill="none" stroke="#6B2737" strokeWidth="4" strokeLinecap="round" />
            <polygon points="280,115 304,115 298,96 286,96" fill="#F4A261" />

            {/* Smartphone lying on desk */}
            <rect
              x="160"
              y="138"
              width="58"
              height="18"
              rx="4"
              fill={stage === 'room' ? '#3B2331' : '#58293A'}
              stroke="#FFE0B5"
              strokeWidth="1.5"
            />
            {stage === 'room' && (
              <circle cx="189" cy="147" r="3" fill="#F4A261" className="animate-ping" />
            )}
          </svg>

          {/* Character sitting/standing by desk */}
          <div className="pointer-events-none absolute bottom-3 left-16">
            <HimCharacter
              mood={stage === 'choose-hi' ? 'nervous' : 'happy'}
              outfit="casual"
              className="h-28 w-20"
            />
          </div>

          {/* Secret Flower Surprise on Windowsill */}
          <SecretSpot
            secretId="secret-ch1-flower"
            discovered={discoveredSecrets.includes('secret-ch1-flower')}
            onDiscover={onDiscoverSecret}
            className="absolute right-[112px] top-[76px]"
            label="Windowsill flower"
          />

          {/* Interactive Phone Hotspot on Desk */}
          {stage === 'room' && (
            <button
              type="button"
              onClick={() => setStage('chat')}
              className="absolute bottom-[68px] left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#6B2737] px-3.5 py-2 text-xs font-bold text-white shadow-lg ring-4 ring-[#F4A261]/40 animate-bounce"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Tap Phone to Unlock</span>
            </button>
          )}
        </div>

        {/* Stage Content */}
        <AnimatePresence mode="wait">
          {stage === 'room' && (
            <motion.div
              key="room-note"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-2xl border border-[#ECC4CA] bg-white/85 p-4 text-center shadow-sm"
            >
              <div className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE2E7] text-[#6B2737]">
                <Lock className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-[#4A1A25]">
                It’s the evening of <span className="font-bold">5th August</span>. A smartphone on
                the desk just lit up with a message.
              </p>
              <p className="mt-1 text-xs text-[#874B58]">
                Tap the phone on the desk to unlock it (and check the windowsill flower too!).
              </p>
            </motion.div>
          )}

          {stage === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="overflow-hidden rounded-3xl border border-[#DFB9C1] bg-[#FFFDF9] shadow-xl"
            >
              {/* Recreated Phone Header */}
              <div className="flex items-center justify-between bg-[#6B2737] px-4 py-2.5 text-white">
                <div className="flex items-center gap-2">
                  <Unlock className="h-3.5 w-3.5 text-[#F7C59F]" />
                  <span className="text-xs font-bold">Messages • 5th August</span>
                </div>
                <span className="text-[10px] opacity-80">Sayantika&apos;s Sister</span>
              </div>

              <div className="space-y-2.5 p-4 text-sm">
                <div className="max-w-[85%] rounded-2xl rounded-tl-xs bg-[#F4E3E6] px-3.5 py-2.5 text-[#3B1F27]">
                  <p className="text-[10px] font-bold text-[#8A3B4C]">Her Sister</p>
                  <p className="mt-0.5 font-medium">&ldquo;Do you also go to Gold&apos;s Gym?&rdquo;</p>
                </div>

                {chatStep >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-tr-xs bg-[#6B2737] px-3.5 py-2.5 text-white"
                  >
                    <p>Wait... yeah! Why do you ask?</p>
                  </motion.div>
                )}

                {chatStep >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-[85%] rounded-2xl rounded-tl-xs bg-[#F4E3E6] px-3.5 py-2.5 text-[#3B1F27]"
                  >
                    <p>My sister also goes there too!</p>
                  </motion.div>
                )}

                {chatStep >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-tr-xs bg-[#6B2737] px-3.5 py-2.5 text-white"
                  >
                    <p>Oh really? Show me her picture!</p>
                  </motion.div>
                )}

                {chatStep >= 5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-[88%] rounded-2xl rounded-tl-xs border border-[#EBC7CE] bg-[#FFF5F6] p-3 text-[#4A1A25]"
                  >
                    <p className="text-xs font-semibold text-[#8A3B4C]">
                      She shared your Instagram profile...
                    </p>
                    <button
                      type="button"
                      onClick={() => setStage('instagram')}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C84B6E] to-[#E07A5F] py-2.5 text-xs font-bold text-white shadow-sm active:scale-95"
                    >
                      <Camera className="h-4 w-4" />
                      <span>Open Shared Profile</span>
                    </button>
                  </motion.div>
                )}
              </div>

              {chatStep < 5 && (
                <div className="border-t border-[#F2DDE1] p-3">
                  <button
                    type="button"
                    onClick={() => setChatStep((s) => s + 1)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FCE8EC] py-2.5 text-xs font-bold text-[#6B2737] active:scale-[0.98]"
                  >
                    <span>Continue Chat</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {stage === 'instagram' && (
            <motion.div
              key="insta-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-[#ECC3CB] bg-white p-5 text-center shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#F4A261] via-[#E07A8B] to-[#8B3A4A] p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#FFF8F2]">
                  <Camera className="h-7 w-7 text-[#8B3A4A]" />
                </div>
              </div>
              <p className="mt-3 text-xs font-bold tracking-wider uppercase text-[#A45565]">
                Instagram Profile Shared
              </p>
              <h3 className="mt-0.5 font-serif-story text-2xl font-bold text-[#4A1A25]">
                @sayantika
              </h3>
              <p className="mt-1 text-xs text-[#7D4D58]">
                A profile link waiting to be opened...
              </p>
              <button
                type="button"
                onClick={() => setStage('profile-reveal')}
                className="mt-4 w-full rounded-2xl bg-[#6B2737] py-3.5 text-xs font-bold tracking-widest uppercase text-white shadow-md active:scale-[0.98]"
              >
                [ VIEW PROFILE ]
              </button>
            </motion.div>
          )}

          {stage === 'profile-reveal' && (
            <motion.div
              key="profile-reveal"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-[#ECC3CB] bg-white p-5 shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#E07A8B] bg-gradient-to-b from-[#FFE6DC] to-[#FAD0D8] flex items-end justify-center">
                  {/* Illustrated Sayantika Portrait */}
                  <svg viewBox="0 0 100 100" className="h-24 w-24">
                    <path d="M22 45 C18 70, 20 98, 25 100 L75 100 C80 98, 82 70, 78 45 C74 22, 26 22, 22 45 Z" fill="#2A1B22" />
                    <path d="M32 76 L68 76 L74 100 L26 100 Z" fill="#F29CA3" />
                    <ellipse cx="50" cy="48" rx="20" ry="22" fill="#F7D2B7" />
                    <path d="M30 44 C30 24, 70 24, 70 44 C64 35, 56 34, 50 38 C43 34, 36 37, 30 44 Z" fill="#2A1B22" />
                    <circle cx="42" cy="48" r="2.5" fill="#2A1B22" />
                    <circle cx="58" cy="48" r="2.5" fill="#2A1B22" />
                    <ellipse cx="38" cy="54" rx="4" ry="2" fill="#E87A88" opacity="0.5" />
                    <ellipse cx="62" cy="54" rx="4" ry="2" fill="#E87A88" opacity="0.5" />
                    <path d="M44 58 Q50 63 56 58" fill="none" stroke="#7A2E3B" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-hand text-2xl font-bold text-[#6B2737]">&ldquo;That&apos;s her?&rdquo;</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C2B36]">
                    She looked so cute and sweet. And somehow, I ended up following her.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStage('choose-hi')}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
              >
                <span>A Few Days Later...</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {stage === 'choose-hi' && (
            <motion.div
              key="choose-hi"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-[#ECC3CB] bg-white/95 p-5 shadow-xl"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A4B5C]">
                Her sister suggested I start a conversation...
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {[
                  'What if she thinks I am a creep?',
                  'What if I disturb her?',
                  'What if she finds it weird?',
                ].map((thought) => (
                  <span
                    key={thought}
                    className="rounded-full bg-[#FBECEF] px-2.5 py-1 text-[11px] italic text-[#7A3D4B]"
                  >
                    💭 {thought}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm font-semibold text-[#4A1A25]">
                What message do you think your overthinking boyfriend finally sent?
              </p>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {['Hi', 'Hey', 'Hello'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleGuess(opt)}
                    className="rounded-2xl border-2 border-[#E7BFC7] bg-[#FFF8F6] py-3.5 text-base font-bold text-[#6B2737] transition hover:border-[#6B2737] active:scale-95"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {stage === 'hi-reveal' && (
            <motion.div
              key="hi-reveal"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 rounded-3xl border border-[#ECC3CB] bg-white/95 p-5 text-center shadow-xl"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A4B5C]">
                You guessed &ldquo;{pickedOption}&rdquo;...
              </p>
              <p className="text-sm leading-relaxed text-[#5C2B36]">
                &ldquo;Well, you weren&apos;t exactly wrong. But your overthinking boyfriend finally
                managed to send a simple...&rdquo;
              </p>

              {/* Animated HI. */}
              <div className="mx-auto inline-flex items-center gap-2 rounded-2xl bg-[#6B2737] px-7 py-4 text-white shadow-lg">
                <motion.span
                  initial={{ opacity: 0, y: 12, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="font-serif-story text-4xl font-bold tracking-wider"
                >
                  H
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 12, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.55, type: 'spring' }}
                  className="font-serif-story text-4xl font-bold tracking-wider"
                >
                  I.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  <CheckCheck className="ml-1 h-5 w-5 text-[#98E2C6]" />
                </motion.span>
              </div>

              <p className="font-hand text-2xl leading-snug text-[#4A1A25]">
                &ldquo;Just two letters. Such a small message. Little did I know that those two
                letters would become the best decision of my life.&rdquo;
              </p>

              <ChapterPhotoSnippet
                chapterId="ch1"
                photos={photos}
                label="5th August Memory"
                onOpenAlbum={onOpenAlbum}
              />

              <button
                type="button"
                onClick={onComplete}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-md active:scale-[0.98]"
              >
                <span>Continue to Chapter 2</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

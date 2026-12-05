import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Bell, Heart, Sparkles } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { SecretSpot } from '../common/SecretSpot'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter3Props {
  discoveredSecrets: string[]
  photos: AlbumPhoto[]
  onDiscoverSecret: (id: string) => void
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

type Stage = 'notification' | 'typing-first' | 'confession' | 'her-reply' | 'evening-sky'

export const Chapter3Confession: React.FC<Chapter3Props> = ({
  discoveredSecrets,
  photos,
  onDiscoverSecret,
  onOpenAlbum,
  onComplete,
}) => {
  const [stage, setStage] = useState<Stage>('notification')
  const [showILikeYou, setShowILikeYou] = useState(false)

  useEffect(() => {
    if (stage === 'typing-first') {
      const t1 = setTimeout(() => {
        setStage('confession')
      }, 1500)
      return () => clearTimeout(t1)
    }
    if (stage === 'confession') {
      const t2 = setTimeout(() => {
        setShowILikeYou(true)
      }, 1400)
      return () => clearTimeout(t2)
    }
  }, [stage])

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#2B1B38] via-[#592E53] to-[#C87D87] px-4 pb-24 pt-4 text-[#FFF7F2]">
      <FloatingParticles variant="stars" count={18} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#FFE0C4]">
            Chapter 3 • 14th October
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold text-white">
            The Accidental Confession
          </h2>
        </div>

        {/* Illustrated Evening Sky Window / Visual Novel Stage */}
        <div className="relative h-52 w-full overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-[#1E132C] via-[#4A254B] to-[#B05C73] shadow-2xl">
          {/* Crescent Moon & Twinkling Stars */}
          <svg viewBox="0 0 380 200" className="h-full w-full">
            <circle cx="315" cy="46" r="16" fill="#FFE8B6" />
            <circle cx="322" cy="42" r="14" fill="#2A193B" />
            <circle cx="60" cy="38" r="1.8" fill="#FFF" />
            <circle cx="115" cy="24" r="1.4" fill="#FFE5A5" />
            <circle cx="195" cy="52" r="2" fill="#FFF" />
            <circle cx="255" cy="30" r="1.5" fill="#FFE5A5" />
            <circle cx="88" cy="78" r="1.4" fill="#FFF" />
            {/* Soft twilight clouds */}
            <ellipse cx="95" cy="145" rx="90" ry="22" fill="rgba(255,196,178,0.16)" />
            <ellipse cx="290" cy="138" rx="85" ry="20" fill="rgba(255,196,178,0.16)" />
            {/* Balcony railing */}
            <rect x="0" y="168" width="380" height="32" fill="#281629" opacity="0.65" />
          </svg>

          {/* Secret Star Surprise */}
          <SecretSpot
            secretId="secret-ch3-star"
            discovered={discoveredSecrets.includes('secret-ch3-star')}
            onDiscover={onDiscoverSecret}
            className="absolute left-7 top-6"
            label="Twilight star"
          />

          {/* Characters appear together in the final romantic transition */}
          {stage === 'evening-sky' ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-x-0 bottom-2 flex items-end justify-center gap-2"
            >
              <HimCharacter mood="happy" outfit="night" facing="right" className="h-28 w-20" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="mb-16 text-[#FFB5C2]"
              >
                <Heart className="h-5 w-5" fill="currentColor" />
              </motion.div>
              <HerCharacter mood="blushing" outfit="night" facing="left" className="h-28 w-20" />
            </motion.div>
          ) : (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
              <p className="rounded-full bg-black/30 px-3.5 py-1 text-[11px] text-[#FFE2D6] backdrop-blur-xs">
                Evening • Just an ordinary conversation... or so we thought
              </p>
            </div>
          )}
        </div>

        {/* Visual Novel Interface */}
        <AnimatePresence mode="wait">
          {stage === 'notification' && (
            <motion.div
              key="notif"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-3"
            >
              <button
                type="button"
                onClick={() => setStage('typing-first')}
                className="flex w-full items-center gap-3.5 rounded-3xl border border-white/25 bg-white/15 p-4 text-left shadow-xl backdrop-blur-md transition active:scale-[0.98]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F4A261] text-[#3A1926] shadow-md">
                  <Bell className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FFD6B8]">
                      New Message
                    </span>
                    <span className="text-[11px] text-white/75">14 October</span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    14 October — Tap to open chat
                  </p>
                </div>
              </button>
              <p className="text-center text-xs text-white/75">
                Tap the notification to step back into that evening chat.
              </p>
            </motion.div>
          )}

          {(stage === 'typing-first' || stage === 'confession' || stage === 'her-reply') && (
            <motion.div
              key="vn-chat"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-white/20 bg-[#25152E]/80 p-4 shadow-2xl backdrop-blur-md"
            >
              <div className="text-center text-[11px] font-semibold uppercase tracking-widest text-[#F4B8C4]">
                14 October • Evening Chat
              </div>

              <div className="max-w-[84%] rounded-2xl rounded-tl-xs bg-white/12 px-3.5 py-2.5 text-sm text-[#FFF2EE]">
                We were just talking normally, getting to know each other...
              </div>

              {stage === 'typing-first' && (
                <div className="ml-auto inline-flex items-center gap-1.5 rounded-2xl rounded-tr-xs bg-[#8B3A4A] px-4 py-2.5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/80" />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-white/80"
                    style={{ animationDelay: '0.15s' }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-white/80"
                    style={{ animationDelay: '0.3s' }}
                  />
                </div>
              )}

              {(stage === 'confession' || stage === 'her-reply') && (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-tr-xs bg-[#8B3A4A] px-3.5 py-2.5 text-sm text-white shadow-sm"
                  >
                    &ldquo;Actually, there&apos;s something I wanted to tell you...&rdquo;
                  </motion.div>

                  {!showILikeYou ? (
                    <div className="ml-auto inline-flex items-center gap-1.5 rounded-2xl bg-[#8B3A4A]/70 px-3.5 py-2 text-xs text-white/80">
                      <span>typing...</span>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="ml-auto max-w-[78%] rounded-2xl rounded-tr-xs bg-gradient-to-r from-[#C84B6E] to-[#E07A5F] px-4 py-3 text-base font-bold text-white shadow-lg"
                    >
                      &ldquo;I like you.&rdquo;
                    </motion.div>
                  )}
                </>
              )}

              {stage === 'confession' && showILikeYou && (
                <button
                  type="button"
                  onClick={() => setStage('her-reply')}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-xs font-bold tracking-widest uppercase text-[#5C2235] shadow-md active:scale-[0.98]"
                >
                  <span>Tap to Reveal Your Reply</span>
                </button>
              )}

              {stage === 'her-reply' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 pt-1"
                >
                  <div className="max-w-[78%] rounded-2xl rounded-tl-xs bg-[#FFE5EC] px-4 py-3 text-base font-bold text-[#6B2737] shadow-md">
                    &ldquo;I like you too.&rdquo;
                  </div>

                  <div className="rounded-2xl bg-white/10 p-3.5 text-sm leading-relaxed text-[#FFEBE3]">
                    Apparently, you had liked me for a while but hadn&apos;t said anything because,
                    according to you, boys should make the first move.
                  </div>

                  <button
                    type="button"
                    onClick={() => setStage('evening-sky')}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F4A261] to-[#E76F51] py-3.5 text-xs font-bold tracking-widest uppercase text-white shadow-lg active:scale-[0.98]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Look Up at That Sky</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {stage === 'evening-sky' && (
            <motion.div
              key="evening-sky"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 rounded-3xl border border-white/25 bg-[#2A1833]/85 p-5 text-center shadow-2xl backdrop-blur-md"
            >
              <p className="font-hand text-2xl leading-relaxed text-[#FFEAD9]">
                &ldquo;That random girl whose Instagram profile I had once looked at was no longer
                just someone I was curious about.
                <br />
                <br />
                You were becoming someone special.&rdquo;
              </p>

              <div className="text-[#3B1F27]">
                <ChapterPhotoSnippet
                  chapterId="ch3"
                  photos={photos}
                  label="14th October Memory"
                  onOpenAlbum={onOpenAlbum}
                />
              </div>

              <button
                type="button"
                onClick={onComplete}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-xs font-bold tracking-widest uppercase text-[#5C2235] shadow-md active:scale-[0.98]"
              >
                <span>Continue to Chapter 4</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

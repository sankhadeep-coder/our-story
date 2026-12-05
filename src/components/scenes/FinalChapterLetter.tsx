import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { FastForward, Gift, Heart, Images, MailOpen, RotateCcw, Sparkles } from 'lucide-react'
import { FULL_BIRTHDAY_LETTER_PARAGRAPHS, SECRET_SURPRISES } from '../../data/letterText'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { SecretSpot } from '../common/SecretSpot'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface FinalChapterProps {
  discoveredSecrets: string[]
  photos: AlbumPhoto[]
  birthdayUnlocked: boolean
  onDiscoverSecret: (id: string) => void
  onOpenAlbum: (ch: ChapterId) => void
  onUnlockBirthday: () => void
  onRestartStory: () => void
}

export const FinalChapterLetter: React.FC<FinalChapterProps> = ({
  discoveredSecrets,
  photos,
  birthdayUnlocked,
  onDiscoverSecret,
  onOpenAlbum,
  onUnlockBirthday,
  onRestartStory,
}) => {
  const [phase, setPhase] = useState<'sealed' | 'reading' | 'birthday'>(
    birthdayUnlocked ? 'reading' : 'sealed',
  )
  const [visibleChars, setVisibleChars] = useState(0)
  const [skipTyping, setSkipTyping] = useState(birthdayUnlocked)
  const letterEndRef = useRef<HTMLDivElement | null>(null)

  const fullTextJoined = useMemo(() => FULL_BIRTHDAY_LETTER_PARAGRAPHS.join('\n\n'), [])
  const totalLength = fullTextJoined.length

  useEffect(() => {
    if (phase !== 'reading' || skipTyping) return
    if (visibleChars >= totalLength) return

    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        const next = Math.min(totalLength, prev + 8)
        if (next >= totalLength) {
          clearInterval(timer)
        }
        return next
      })
    }, 28)

    return () => clearInterval(timer)
  }, [phase, skipTyping, visibleChars, totalLength])

  const typingFinished = skipTyping || visibleChars >= totalLength

  const renderedParagraphs = useMemo(() => {
    const slice = skipTyping ? fullTextJoined : fullTextJoined.slice(0, visibleChars)
    return slice.split('\n\n')
  }, [fullTextJoined, skipTyping, visibleChars])

  const handleOpenLetter = () => {
    setPhase('reading')
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F4A261', '#E8A0A8', '#FFD166', '#6B2737'],
    })
  }

  const handleUnlockBirthday = () => {
    onUnlockBirthday()
    setPhase('birthday')
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#FFE5A5', '#F4A261', '#E8A0A8', '#FF758F'],
    })
  }

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#171123] via-[#2F1B3A] to-[#6B2737] px-4 pb-24 pt-4 text-[#FFF7EE]">
      <FloatingParticles variant="stars" count={24} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#FFE0A6]">
            Final Chapter • 12 December 2026
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold text-white">
            Under The Starry Sky
          </h2>
        </div>

        {/* Both Illustrated Characters Sitting Together Under Starry Sky */}
        <div className="relative h-52 w-full overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-[#120D1D] via-[#281736] to-[#4A2138] shadow-2xl">
          <svg viewBox="0 0 380 205" className="h-full w-full">
            {/* Crescent Moon */}
            <circle cx="72" cy="46" r="18" fill="#FFE8B6" />
            <circle cx="80" cy="41" r="15" fill="#181026" />
            {/* Milky glow & stars */}
            {[
              [140, 28],
              [180, 54],
              [225, 24],
              [280, 48],
              [330, 32],
              [120, 72],
              [255, 76],
              [315, 84],
              [42, 84],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx % 2 === 0 ? 1.8 : 1.3}
                fill={idx % 3 === 0 ? '#FFE5A5' : '#FFFFFF'}
              />
            ))}
            {/* Hilltop / Terrace */}
            <path d="M0 164 Q190 138 380 164 L380 205 L0 205 Z" fill="#231226" />
          </svg>

          {/* Secret Birthday Star */}
          <SecretSpot
            secretId="secret-final-star"
            discovered={discoveredSecrets.includes('secret-final-star')}
            onDiscover={onDiscoverSecret}
            className="absolute right-6 top-5"
            label="Birthday wish star"
          />

          {/* Couple sitting close together watching stars */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-end justify-center">
            <HimCharacter mood="happy" outfit="night" facing="right" className="h-28 w-20" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mb-14 -mx-1 text-[#FF8FA3]"
            >
              <Heart className="h-5 w-5" fill="currentColor" />
            </motion.div>
            <HerCharacter mood="happy" outfit="night" facing="left" className="h-28 w-20" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {phase === 'sealed' && (
            <motion.div
              key="sealed"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4 rounded-3xl border border-white/25 bg-[#2A1732]/90 p-6 text-center shadow-2xl backdrop-blur-md"
            >
              <p className="font-serif-story text-xl font-bold tracking-widest uppercase text-[#FFE0A6]">
                YOU MADE IT THROUGH OUR STORY.
              </p>

              {/* Sealed Envelope Illustration */}
              <div className="mx-auto my-2 flex h-32 w-56 flex-col items-center justify-center rounded-2xl border-2 border-[#E8C5CC] bg-[#FFF8EE] text-[#4A1A25] shadow-lg relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-14 border-b border-[#E5C5C8] bg-[#FCE8E0]" />
                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#8B2330] text-[#FFE5B4] shadow-md">
                  <Heart className="h-5 w-5" fill="currentColor" />
                </div>
                <p className="relative z-10 mt-2 font-hand text-xl font-bold text-[#6B2737]">
                  For Sayantika ❤️
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenLetter}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F4A261] to-[#E76F51] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-lg active:scale-[0.98]"
              >
                <MailOpen className="h-4 w-4" />
                <span>[ OPEN YOUR LETTER ]</span>
              </button>
            </motion.div>
          )}

          {phase === 'reading' && (
            <motion.div
              key="reading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Typewriter Controls */}
              {!typingFinished && (
                <div className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                  <span className="text-xs text-[#FFE5D6]">Writing your letter...</span>
                  <button
                    type="button"
                    onClick={() => setSkipTyping(true)}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#6B2737] active:scale-95"
                  >
                    <FastForward className="h-3 w-3" />
                    <span>Show Full Letter</span>
                  </button>
                </div>
              )}

              {/* Handwritten Digital Letter */}
              <div className="letter-paper rounded-3xl border border-[#E8C8CE] p-5 text-[#3B1F27] shadow-2xl">
                <div className="space-y-4">
                  {renderedParagraphs.map((para, idx) => {
                    const isHeading =
                      para.startsWith('Chapter ') ||
                      para === 'Our Story ❤️' ||
                      para === 'And That\'s How We Began ❤️'
                    const isGreeting =
                      para.startsWith('HAPPYYY BIRTHDAYYYY') || para.startsWith('Dear Sayantika')

                    return (
                      <p
                        key={idx}
                        className={`whitespace-pre-line ${
                          isHeading
                            ? 'pt-2 font-serif-story text-xl font-bold text-[#6B2737]'
                            : isGreeting
                              ? 'font-hand text-2xl font-bold text-[#8B2330]'
                              : 'font-hand text-[21px] leading-[32px] text-[#3E1D27]'
                        }`}
                      >
                        {para}
                      </p>
                    )
                  })}
                </div>

                {typingFinished && (
                  <motion.div
                    ref={letterEndRef}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 space-y-3 border-t-2 border-dashed border-[#DFB5BE] pt-5 text-center"
                  >
                    <p className="font-serif-story text-xl font-bold text-[#6B2737]">
                      Once again, HAPPIEST BIRTHDAY, MY GIRL! ❤️
                    </p>
                    <p className="font-hand text-xl text-[#4A1A25]">
                      I don&apos;t know what the future has planned for us, but I know that I&apos;m
                      really glad our paths crossed.
                    </p>
                    <p className="font-hand text-xl text-[#4A1A25]">
                      And if I could go back to 5th August, knowing everything that would happen
                      afterwards, I would still send that Hi.
                    </p>
                    <p className="pt-1 font-serif-story text-2xl font-extrabold tracking-wide text-[#8B2330]">
                      I WOULD CHOOSE YOU AGAIN.
                    </p>
                  </motion.div>
                )}
              </div>

              {typingFinished && (
                <>
                  <div className="text-[#3B1F27]">
                    <ChapterPhotoSnippet
                      chapterId="final"
                      photos={photos}
                      label="Birthday Girl ❤️"
                      onOpenAlbum={onOpenAlbum}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleUnlockBirthday}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F4A261] via-[#E76F51] to-[#D64550] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-xl active:scale-[0.98]"
                  >
                    <Gift className="h-4 w-4" />
                    <span>Unlock Your Birthday Surprise</span>
                  </button>
                </>
              )}
            </motion.div>
          )}

          {phase === 'birthday' && (
            <motion.div
              key="birthday-surprise"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4 rounded-3xl border border-[#FFD166]/50 bg-[#2A152C]/92 p-6 text-center shadow-2xl backdrop-blur-md"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD166] to-[#F4A261] text-[#4A1A25] shadow-lg">
                <Sparkles className="h-7 w-7" />
              </div>

              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFD166]">
                12 December 2026 • Happy Birthday Sayantika
              </p>

              <h3 className="font-serif-story text-3xl font-bold text-white">
                Our Little Memory Home ❤️
              </h3>

              <p className="font-hand text-2xl leading-relaxed text-[#FFEBE0]">
                &ldquo;Your birthday gift isn&apos;t just this website.
                <br />
                <br />
                It&apos;s a little place where all our memories live.
                <br />
                <br />
                And whenever you miss any of these moments, you can come back here and relive
                them.&rdquo;
              </p>

              <div className="rounded-2xl bg-white/10 p-3.5 text-xs text-[#FFE0CE]">
                Secret Surprises Found:{' '}
                <span className="font-bold text-[#FFD166]">
                  {discoveredSecrets.length}/{SECRET_SURPRISES.length}
                </span>{' '}
                • Memory Album Photos:{' '}
                <span className="font-bold text-[#FFD166]">{photos.length}</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenAlbum('final')}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/25 bg-white/10 py-3 text-xs font-semibold text-white active:scale-95"
                >
                  <Images className="h-4 w-4" />
                  <span>Memory Album</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('reading')}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/25 bg-white/10 py-3 text-xs font-semibold text-white active:scale-95"
                >
                  <MailOpen className="h-4 w-4" />
                  <span>Read Letter</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onRestartStory}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-xs font-bold tracking-widest uppercase text-[#5C2235] shadow-lg active:scale-[0.98]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>[ START OUR STORY AGAIN ]</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

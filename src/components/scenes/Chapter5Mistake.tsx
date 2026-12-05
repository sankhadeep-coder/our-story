import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, HelpCircle } from 'lucide-react'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter5Props {
  photos: AlbumPhoto[]
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

type Step =
  | 'meet'
  | 'upset'
  | 'her-line'
  | 'his-reply'
  | 'pause-reveal'
  | 'sister-help'
  | 'reflection'

export const Chapter5Mistake: React.FC<Chapter5Props> = ({
  photos,
  onOpenAlbum,
  onComplete,
}) => {
  const [step, setStep] = useState<Step>('meet')

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-x-clip bg-gradient-to-b from-[#DFD5DC] via-[#C6B1BD] to-[#987B8C] px-4 pb-16 pt-4 text-[#3D1D29]">
      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/75 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#5B3E52]">
            Chapter 5 • 20th October
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold text-[#3A1E2B]">
            The First Big Mistake
          </h2>
        </div>

        {/* Quieter Railway Station Scene */}
        <div className="relative h-56 w-full overflow-hidden rounded-3xl border border-[#B9A1AE] bg-[#CFC1CA] shadow-lg">
          <svg viewBox="0 0 380 215" className="h-full w-full">
            <defs>
              <linearGradient id="quietSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B8A9B8" />
                <stop offset="100%" stopColor="#E6D5DC" />
              </linearGradient>
            </defs>
            <rect width="380" height="155" fill="url(#quietSky)" />
            {/* Quiet Shed & Empty Lamp Post */}
            <polygon points="35,42 345,42 330,58 50,58" fill="#5D4858" />
            <rect x="85" y="58" width="6" height="100" fill="#6F5969" />
            <rect x="290" y="58" width="6" height="100" fill="#6F5969" />
            <circle cx="190" cy="76" r="10" fill="#FFF7EE" stroke="#5D4858" strokeWidth="2.5" />
            <rect x="0" y="152" width="380" height="38" fill="#B5A4AE" />
            <rect x="0" y="185" width="380" height="4" fill="#D9B65B" opacity="0.7" />
            <rect x="0" y="189" width="380" height="28" fill="#6E5D68" />
          </svg>

          {/* Animated Characters */}
          <div className="pointer-events-none absolute inset-x-0 bottom-7 flex items-end justify-center gap-6">
            <motion.div
              animate={
                step === 'pause-reveal'
                  ? { rotate: [-3, 3, -3, 0], y: [0, -3, 0] }
                  : undefined
              }
              transition={{ repeat: step === 'pause-reveal' ? Infinity : 0, duration: 1.4 }}
              className="relative"
            >
              <HimCharacter
                mood={
                  step === 'his-reply'
                    ? 'innocent'
                    : step === 'pause-reveal'
                      ? 'confused'
                      : step === 'reflection'
                        ? 'sad'
                        : 'nervous'
                }
                outfit="casual"
                facing="right"
                className="h-28 w-20"
              />
              {step === 'pause-reveal' && (
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.1 }}
                  className="absolute -right-2 -top-2 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-[#6B2737] shadow"
                >
                  ??? 🤯
                </motion.div>
              )}
            </motion.div>

            <HerCharacter
              mood={
                step === 'upset' || step === 'her-line' || step === 'his-reply' || step === 'pause-reveal'
                  ? 'upset'
                  : 'happy'
              }
              outfit="casual"
              facing="left"
              className="h-28 w-20"
            />
          </div>
        </div>

        {/* Interactive Dialogue & Honest Story Beats */}
        <AnimatePresence mode="wait">
          {step === 'meet' && (
            <motion.div
              key="meet"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-[#D4BEC8] bg-white/90 p-5 shadow-lg"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5468]">
                20th October — Meeting Again
              </p>
              <p className="text-sm leading-relaxed text-[#4A2535]">
                If our story were a movie, this would be the part where the hero does something
                incredibly stupid. We met again on 20th October...
              </p>
              <div className="rounded-2xl bg-[#F5EDF1] p-3 text-xs italic text-[#634353]">
                I didn&apos;t compliment you. I didn&apos;t express how I felt. I froze up and
                didn&apos;t say the things you probably expected me to say.
              </div>
              <button
                type="button"
                onClick={() => setStep('upset')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5B3E52] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
              >
                <span>What Happened Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {step === 'upset' && (
            <motion.div
              key="upset"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-[#D4BEC8] bg-white/92 p-5 text-center shadow-lg"
            >
              <p className="font-serif-story text-2xl font-bold text-[#5B3E52]">
                &ldquo;You got upset.&rdquo;
              </p>
              <p className="text-sm text-[#5A3A4A]">
                And honestly, you had every reason to feel that way.
              </p>
              <button
                type="button"
                onClick={() => setStep('her-line')}
                className="w-full rounded-2xl bg-[#5B3E52] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
              >
                Tap to Hear What You Said
              </button>
            </motion.div>
          )}

          {step === 'her-line' && (
            <motion.div
              key="her-line"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-[#D4BEC8] bg-white/95 p-5 shadow-lg"
            >
              <div className="max-w-[90%] rounded-2xl rounded-tl-xs bg-[#FCE8EC] px-4 py-3 text-[#4A1A25]">
                <p className="text-[10px] font-bold uppercase text-[#8B3A4A]">Sayantika</p>
                <p className="mt-0.5 text-base font-bold">
                  &ldquo;We should not continue this anymore.&rdquo;
                </p>
              </div>
              <p className="text-xs text-[#6B4B5B]">
                Any normal person would panic, apologize, or explain how much they care. Now tap to
                see what I said with an innocent smile...
              </p>
              <button
                type="button"
                onClick={() => setStep('his-reply')}
                className="w-full rounded-2xl bg-[#5B3E52] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
              >
                See My Genius Reply
              </button>
            </motion.div>
          )}

          {step === 'his-reply' && (
            <motion.div
              key="his-reply"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-[#D4BEC8] bg-white/95 p-5 shadow-lg"
            >
              <div className="max-w-[90%] rounded-2xl rounded-tl-xs bg-[#FCE8EC] px-4 py-2.5 text-sm text-[#4A1A25]">
                <span className="font-bold">Her:</span> &ldquo;We should not continue this anymore.&rdquo;
              </div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="ml-auto max-w-[75%] rounded-2xl rounded-tr-xs bg-[#5B3E52] px-4 py-3 text-white"
              >
                <p className="text-[10px] opacity-80">Me (with an innocent smile):</p>
                <p className="text-lg font-bold">&ldquo;It&apos;s okay.&rdquo;</p>
              </motion.div>

              <button
                type="button"
                onClick={() => setStep('pause-reveal')}
                className="w-full rounded-2xl bg-[#FCE8EC] py-3 text-xs font-bold uppercase tracking-wider text-[#5B3E52] active:scale-[0.98]"
              >
                ...Wait What?!
              </button>
            </motion.div>
          )}

          {step === 'pause-reveal' && (
            <motion.div
              key="pause-reveal"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-[#D4BEC8] bg-white/95 p-5 text-center shadow-xl"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E6EC] text-[#5B3E52]">
                <HelpCircle className="h-6 w-6" />
              </div>
              <p className="font-serif-story text-2xl font-extrabold tracking-wide text-[#6B2737]">
                YES. THAT WAS MY RESPONSE.
              </p>
              <p className="text-sm leading-relaxed text-[#4A2535]">
                &ldquo;I genuinely don&apos;t know what was going on inside my head at that
                moment.&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setStep('sister-help')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5B3E52] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
              >
                <span>How We Fixed It</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {step === 'sister-help' && (
            <motion.div
              key="sister-help"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3 rounded-3xl border border-[#D4BEC8] bg-white/95 p-5 shadow-lg"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5468]">
                Thank Goodness For Your Sister
              </p>
              <p className="text-sm leading-relaxed text-[#4A2535]">
                Thankfully, your sister stepped in and convinced us to sort things out.
              </p>
              <p className="text-sm leading-relaxed text-[#4A2535]">
                That incident made one thing very clear: you wanted me to express myself, to feel
                that I cared and was excited to be with you.
              </p>
              <button
                type="button"
                onClick={() => setStep('reflection')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5B3E52] py-3.5 text-xs font-bold tracking-wider uppercase text-white active:scale-[0.98]"
              >
                <span>What Was Really In My Head</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {step === 'reflection' && (
            <motion.div
              key="reflection"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 rounded-3xl border border-[#D4BEC8] bg-white/95 p-5 text-center shadow-xl"
            >
              <p className="font-hand text-2xl leading-relaxed text-[#4A1A25]">
                &ldquo;It wasn&apos;t because I didn&apos;t care.
                <br />
                <br />
                It was because I was constantly thinking about what to say, what if you
                misunderstood, what if I said something stupid.
                <br />
                <br />
                Sometimes I overthought so much that I ended up saying absolutely nothing.&rdquo;
              </p>

              <ChapterPhotoSnippet
                chapterId="ch5"
                photos={photos}
                label="20th October Memory"
                onOpenAlbum={onOpenAlbum}
              />

              <button
                type="button"
                onClick={onComplete}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5B3E52] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-md active:scale-[0.98]"
              >
                <span>Continue to Chapter 6</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

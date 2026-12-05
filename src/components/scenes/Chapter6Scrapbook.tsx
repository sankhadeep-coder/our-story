import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { SecretSpot } from '../common/SecretSpot'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter6Props {
  discoveredSecrets: string[]
  photos: AlbumPhoto[]
  onDiscoverSecret: (id: string) => void
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

interface TypoQuestion {
  typoText: string
  options: string[]
  correctIndex: number
  reaction: string
}

const TYPO_ROUNDS: TypoQuestion[] = [
  {
    typoText: '“I reachd teh statsion earlyy, did yu eat propely todya??”',
    options: [
      'I reached the station early, did you eat properly today?',
      'I am going to the gym, bye!',
      'Wait, what train are you taking tomorrow?',
    ],
    correctIndex: 0,
    reaction: '10/10 decoding! Even with five spelling mistakes, you got it instantly!',
  },
  {
    typoText: '“Sory my brin stoped workng agian, i misssed yuo alott”',
    options: [
      'My phone battery died in class.',
      'Sorry my brain stopped working again, I missed you a lot!',
      'Let us meet after college tomorrow.',
    ],
    correctIndex: 1,
    reaction: 'Somehow you always read right past the typos and straight into what I meant!',
  },
]

export const Chapter6Scrapbook: React.FC<Chapter6Props> = ({
  discoveredSecrets,
  photos,
  onDiscoverSecret,
  onOpenAlbum,
  onComplete,
}) => {
  const [selectedProfile, setSelectedProfile] = useState<'her' | 'me'>('her')
  const [roundIdx, setRoundIdx] = useState(0)
  const [answeredRound, setAnsweredRound] = useState<number | null>(null)
  const [gameDone, setGameDone] = useState(false)

  const currentRound = TYPO_ROUNDS[roundIdx]

  const handleOption = (idx: number) => {
    setAnsweredRound(idx)
  }

  const nextRound = () => {
    setAnsweredRound(null)
    if (roundIdx + 1 < TYPO_ROUNDS.length) {
      setRoundIdx((r) => r + 1)
    } else {
      setGameDone(true)
    }
  }

  return (
    <div className="paper-texture relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#FFF6EB] via-[#FBE2D0] to-[#F3C4C7] px-4 pb-24 pt-4 text-[#4A1A25]">
      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/80 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#8B3A4A]">
            Chapter 6 • Scrapbook Room
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold leading-tight text-[#4A1A25]">
            The Expressive Girl &amp; Her Emotionally Confused Boy
          </h2>
        </div>

        {/* Scrapbook Memory Room Header Board */}
        <div className="relative rounded-3xl border border-[#E7C2C8] bg-[#FFFDF8] p-4 shadow-lg">
          {/* Washi tape corners */}
          <div className="absolute -top-2 left-6 h-4 w-14 rotate-[-4deg] bg-[#F2A3AE]/70" />
          <div className="absolute -top-2 right-6 h-4 w-14 rotate-[5deg] bg-[#F7C59F]/80" />

          {/* Secret Hidden Envelope */}
          <SecretSpot
            secretId="secret-ch6-letter"
            discovered={discoveredSecrets.includes('secret-ch6-letter')}
            onDiscover={onDiscoverSecret}
            className="absolute right-3 top-3"
            label="Hidden scrapbook note"
          />

          {/* Toggle Character Profile Cards */}
          <div className="grid grid-cols-2 gap-2 pr-9">
            <button
              type="button"
              onClick={() => setSelectedProfile('her')}
              className={`rounded-2xl py-2 text-xs font-bold transition ${
                selectedProfile === 'her'
                  ? 'bg-[#6B2737] text-white shadow-sm'
                  : 'bg-[#FCEEEF] text-[#6B2737]'
              }`}
            >
              HER PROFILE ♥
            </button>
            <button
              type="button"
              onClick={() => setSelectedProfile('me')}
              className={`rounded-2xl py-2 text-xs font-bold transition ${
                selectedProfile === 'me'
                  ? 'bg-[#6B2737] text-white shadow-sm'
                  : 'bg-[#FCEEEF] text-[#6B2737]'
              }`}
            >
              ME PROFILE 😅
            </button>
          </div>

          <AnimatePresence mode="wait">
            {selectedProfile === 'her' ? (
              <motion.div
                key="prof-her"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="mt-3 flex items-center gap-3 rounded-2xl bg-[#FFF3F5] p-3"
              >
                <HerCharacter mood="happy" outfit="casual" className="h-28 w-20 shrink-0" />
                <div className="space-y-1.5">
                  <p className="font-serif-story text-xl font-bold text-[#6B2737]">Sayantika</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Expressive',
                      'Communicative',
                      'Emotional',
                      'Understands when something is wrong',
                    ].map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#6B2737] shadow-2xs"
                      >
                        ✦ {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="prof-me"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="mt-3 flex items-center gap-3 rounded-2xl bg-[#FFF6EE] p-3"
              >
                <HimCharacter mood="confused" outfit="casual" className="h-28 w-20 shrink-0" />
                <div className="space-y-1.5">
                  <p className="font-serif-story text-xl font-bold text-[#6B2737]">Your Boy</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Overthinks',
                      'Makes spelling mistakes',
                      'Sends confusing messages',
                      'Struggles to express feelings',
                      'Makes silly jokes',
                    ].map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#7A3B48] shadow-2xs"
                      >
                        • {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Texting Mini-Game */}
        {!gameDone ? (
          <div className="rounded-3xl border border-[#E7C2C8] bg-white/95 p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#9A4B5C]">
                <Sparkles className="h-3.5 w-3.5" /> Mini-Game: Decode His Text
              </span>
              <span className="text-[11px] font-semibold text-[#7D4D58]">
                {roundIdx + 1}/{TYPO_ROUNDS.length}
              </span>
            </div>

            <div className="rounded-2xl bg-[#6B2737] p-3.5 text-white shadow-sm">
              <p className="text-[10px] uppercase tracking-wider text-[#FFD6BA]">
                Incoming Typo-Filled Message:
              </p>
              <p className="mt-1 font-hand text-2xl leading-snug">{currentRound.typoText}</p>
            </div>

            <p className="text-xs font-semibold text-[#5C2B36]">
              What did he actually mean?
            </p>

            <div className="space-y-2">
              {currentRound.options.map((opt, idx) => {
                const isPicked = answeredRound === idx
                const isCorrect = idx === currentRound.correctIndex
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answeredRound !== null}
                    onClick={() => handleOption(idx)}
                    className={`w-full rounded-2xl border p-3 text-left text-xs font-semibold transition active:scale-[0.98] ${
                      answeredRound === null
                        ? 'border-[#E6C5CC] bg-[#FFF9F6] text-[#4A1A25] hover:border-[#6B2737]'
                        : isCorrect
                          ? 'border-[#2D8A5B] bg-[#E8F8EF] text-[#1E5E3E]'
                          : isPicked
                            ? 'border-[#C83E4D] bg-[#FCE8EB] text-[#8B2330]'
                            : 'border-[#EDE1E4] bg-[#FAF4F5] opacity-60'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>

            {answeredRound !== null && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2.5 rounded-2xl bg-[#FFF3F5] p-3 text-center"
              >
                <p className="text-xs font-semibold text-[#6B2737]">
                  {answeredRound === currentRound.correctIndex
                    ? currentRound.reaction
                    : `Haha close! He actually meant: "${currentRound.options[currentRound.correctIndex]}"`}
                </p>
                <button
                  type="button"
                  onClick={nextRound}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#6B2737] py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  <span>{roundIdx + 1 < TYPO_ROUNDS.length ? 'Next Text' : 'See Reveal'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 rounded-3xl border border-[#E7C2C8] bg-white/95 p-5 text-center shadow-xl"
          >
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#E8F8EF] px-3 py-1 text-xs font-bold text-[#1E5E3E]">
              <CheckCircle2 className="h-4 w-4" /> Decoded With Love
            </div>

            <p className="text-sm leading-relaxed text-[#4A1A25]">
              &ldquo;A guy who can write an entire paragraph with ten spelling mistakes, make five
              typos in one sentence and somehow still expect you to understand everything.&rdquo;
            </p>

            <p className="font-serif-story text-2xl font-bold italic text-[#6B2737]">
              &ldquo;But you do.&rdquo;
            </p>

            <p className="font-hand text-2xl leading-relaxed text-[#5C2B36]">
              &ldquo;Love isn&apos;t just about liking someone. It&apos;s also about learning how
              that person thinks, what makes them happy, what hurts them and what they need from
              you.&rdquo;
            </p>

            <ChapterPhotoSnippet
              chapterId="ch6"
              photos={photos}
              label="Our Silly Conversations"
              onOpenAlbum={onOpenAlbum}
            />

            <button
              type="button"
              onClick={onComplete}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-4 text-xs font-bold tracking-widest uppercase text-white shadow-md active:scale-[0.98]"
            >
              <span>Continue to Chapter 7</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

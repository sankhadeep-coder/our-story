import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter } from '../common/Characters'

interface LandingSceneProps {
  hasSavedProgress: boolean
  onStart: () => void
  onResume?: () => void
}

export const LandingScene: React.FC<LandingSceneProps> = ({
  hasSavedProgress,
  onStart,
  onResume,
}) => {
  return (
    <div className="relative flex min-h-[calc(100vh-56px)] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFF8F0] via-[#FCE0D4] to-[#F2B5BE] px-5 pb-10 pt-6">
      <FloatingParticles variant="petals" count={16} />

      {/* Warm Sunset Illustration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden">
        <div className="mx-auto mt-6 h-44 w-44 rounded-full bg-gradient-to-b from-[#FFD29D] via-[#F79D84] to-transparent opacity-65 blur-xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-[390px] flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E7B7C0] bg-white/75 px-3.5 py-1 text-[11px] font-bold tracking-widest uppercase text-[#7E2E42] shadow-xs backdrop-blur-xs"
        >
          <Sparkles className="h-3 w-3 text-[#E76F51]" />
          <span>12 December 2026 • Birthday Surprise</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 font-serif-story text-5xl font-bold tracking-tight text-[#4A1A25]"
        >
          OUR STORY ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-1.5 font-hand text-2xl font-semibold text-[#8A3B4C]"
        >
          A little journey back to where everything began.
        </motion.p>

        {/* Illustrated Couple Silhouettes / Characters at Sunset */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mt-4 flex items-end justify-center gap-1"
        >
          <div className="animate-float-slow">
            <HimCharacter mood="happy" outfit="casual" facing="right" className="h-28 w-20" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="mb-14 text-[#C83E4D]"
          >
            <Heart className="h-5 w-5" fill="currentColor" />
          </motion.div>
          <div className="animate-float-slow" style={{ animationDelay: '0.6s' }}>
            <HerCharacter mood="happy" outfit="casual" facing="left" className="h-28 w-20" />
          </div>
        </motion.div>

        {/* Scrapbook Opening Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="paper-texture relative mt-2 w-full rounded-3xl border border-[#ECC3CB] bg-[#FFFBF5]/92 p-5 text-left shadow-xl"
        >
          <div className="absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rotate-[-1.5deg] bg-[#F2B5BE]/70" />
          <div className="space-y-3 text-[14.5px] leading-relaxed text-[#4C222D]">
            <p className="font-hand text-2xl font-bold text-[#6B2737]">Hey, birthday girl!</p>
            <p>Before you start exploring, I want to take you somewhere.</p>
            <p>
              Somewhere between a random Instagram follow, a nervous little &lsquo;Hi&rsquo;, a
              railway station, a few flowers and countless silly conversations, something beautiful
              happened.
            </p>
            <p className="font-serif-story text-lg font-bold italic text-[#6B2737]">Our story.</p>
            <p>And today, I want you to experience it all over again.</p>
            <p className="font-semibold text-[#7A2D3E]">Ready to travel back in time?</p>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-20 mx-auto mt-6 w-full max-w-[390px] space-y-2.5"
      >
        <button
          type="button"
          onClick={onStart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#6B2737] via-[#8B3549] to-[#A64253] py-4 text-sm font-bold tracking-widest uppercase text-white shadow-lg shadow-[#6B2737]/25 transition active:scale-[0.98]"
        >
          <span>[ RELIVE OUR STORY ]</span>
        </button>

        {hasSavedProgress && onResume && (
          <button
            type="button"
            onClick={onResume}
            className="flex w-full items-center justify-center rounded-2xl border border-[#DFB3BD] bg-white/85 py-3 text-xs font-semibold text-[#6B2737] transition active:scale-[0.98]"
          >
            Continue Where You Left Off
          </button>
        )}
      </motion.div>
    </div>
  )
}

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flower2, Heart, Mail, Sparkles, Star, X } from 'lucide-react'
import { SECRET_SURPRISES } from '../../data/letterText'
import { audioEngine } from '../../utils/audioEngine'

interface SecretSpotProps {
  secretId: string
  discovered: boolean
  onDiscover: (secretId: string) => void
  className?: string
  label?: string
}

export const SecretSpot: React.FC<SecretSpotProps> = ({
  secretId,
  discovered,
  onDiscover,
  className = '',
  label,
}) => {
  const [open, setOpen] = useState(false)
  const secret = SECRET_SURPRISES.find((s) => s.id === secretId)
  if (!secret) return null

  const Icon =
    secret.icon === 'flower'
      ? Flower2
      : secret.icon === 'heart'
        ? Heart
        : secret.icon === 'letter'
          ? Mail
          : Star

  const handleTap = () => {
    audioEngine.playChime()
    if (!discovered) {
      onDiscover(secretId)
    }
    setOpen(true)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleTap}
        aria-label={label || secret.title}
        className={`group relative flex items-center justify-center rounded-full transition-transform active:scale-90 ${className}`}
      >
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md backdrop-blur-sm transition-all ${
            discovered
              ? 'bg-[#FFE5EC]/90 text-[#B83B5E] ring-2 ring-[#F4A261]/60'
              : 'bg-white/85 text-[#D96B82] ring-2 ring-white/70 animate-pulse-soft'
          }`}
        >
          <Icon className="h-4 w-4" fill={discovered ? 'currentColor' : 'none'} />
        </span>
        {!discovered && (
          <span className="pointer-events-none absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4A261] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#F4A261]" />
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[360px] rounded-3xl border border-[#F3D0D7] bg-[#FFF9F2] p-6 text-center shadow-2xl"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE2E7] text-[#8B2F4B]">
                <Sparkles className="h-6 w-6" />
              </div>
              <p className="text-[11px] font-semibold tracking-widest uppercase text-[#B86B77]">
                Secret Surprise Discovered
              </p>
              <h3 className="mt-1 font-serif-story text-2xl font-bold text-[#4A1A25]">
                {secret.title}
              </h3>
              <p className="mt-3 font-hand text-xl leading-relaxed text-[#5C2B36]">
                “{secret.message}”
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B2737] py-3 text-sm font-semibold text-white active:scale-[0.98]"
              >
                <X className="h-4 w-4" /> Keep This Memory
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

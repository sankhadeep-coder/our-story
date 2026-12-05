import React from 'react'
import { motion } from 'framer-motion'
import { Flower2, Heart, Lock, Mail, Star, X } from 'lucide-react'
import { CHAPTERS, SECRET_SURPRISES } from '../../data/letterText'

interface SecretsModalProps {
  discoveredSecrets: string[]
  onClose: () => void
}

export const SecretsModal: React.FC<SecretsModalProps> = ({ discoveredSecrets, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[84vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl border border-[#ECCBD2] bg-[#FFF8F2] p-5 text-[#4A1A25] shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#B36070]">
              Hidden Surprises
            </p>
            <h2 className="font-serif-story text-2xl font-bold">
              Secret Notes ({discoveredSecrets.length}/{SECRET_SURPRISES.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close secret notes"
            className="rounded-full bg-[#F9E3E6] p-2 text-[#6B2737]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-1.5 text-xs text-[#7D4D58]">
          Keep your eyes open while exploring! Tap hidden flowers, hearts, stars, and notes tucked inside the scenes.
        </p>

        <div className="mt-4 space-y-3">
          {SECRET_SURPRISES.map((secret) => {
            const found = discoveredSecrets.includes(secret.id)
            const chap = CHAPTERS.find((c) => c.id === secret.chapterId)
            const Icon =
              secret.icon === 'flower'
                ? Flower2
                : secret.icon === 'heart'
                  ? Heart
                  : secret.icon === 'letter'
                    ? Mail
                    : Star

            return (
              <div
                key={secret.id}
                className={`rounded-2xl border p-3.5 ${
                  found ? 'border-[#E8BFC8] bg-white' : 'border-[#EDE1E4] bg-[#F7EFF1]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      found ? 'bg-[#FCE2E7] text-[#8B2F4B]' : 'bg-[#E7DADE] text-[#8C757B]'
                    }`}
                  >
                    {found ? <Icon className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A45565]">
                      {chap?.shortTitle}
                    </p>
                    <p className="text-sm font-bold text-[#4A1A25]">
                      {found ? secret.title : 'Hidden Surprise'}
                    </p>
                  </div>
                </div>
                <p className="mt-2 font-hand text-lg leading-snug text-[#5C2B36]">
                  {found
                    ? `“${secret.message}”`
                    : `Hint: Look closely inside the ${chap?.shortTitle} scene!`}
                </p>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

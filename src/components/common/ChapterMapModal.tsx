import React from 'react'
import { motion } from 'framer-motion'
import { Check, Lock, RotateCcw, X } from 'lucide-react'
import { CHAPTERS } from '../../data/letterText'
import type { ChapterId } from '../../types/story'

interface ChapterMapModalProps {
  currentChapter: ChapterId
  unlockedChapters: ChapterId[]
  completedChapters: ChapterId[]
  onSelectChapter: (id: ChapterId) => void
  onRestartStory: () => void
  onClose: () => void
}

export const ChapterMapModal: React.FC<ChapterMapModalProps> = ({
  currentChapter,
  unlockedChapters,
  completedChapters,
  onSelectChapter,
  onRestartStory,
  onClose,
}) => {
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
        className="max-h-[86vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl border border-[#ECCBD2] bg-[#FFF8F2] p-5 text-[#4A1A25] shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#B36070]">
              Time-Travel Map
            </p>
            <h2 className="font-serif-story text-2xl font-bold">Our Story Chapters</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapters"
            className="rounded-full bg-[#F9E3E6] p-2 text-[#6B2737]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {CHAPTERS.map((chap) => {
            const isUnlocked = unlockedChapters.includes(chap.id)
            const isDone = completedChapters.includes(chap.id)
            const isCurrent = currentChapter === chap.id

            return (
              <button
                key={chap.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  onSelectChapter(chap.id)
                  onClose()
                }}
                className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                  isCurrent
                    ? 'border-[#6B2737] bg-[#FCE8EB] shadow-sm'
                    : isUnlocked
                      ? 'border-[#EED2D7] bg-white hover:bg-[#FFF3F4]'
                      : 'cursor-not-allowed border-[#EFE3E5] bg-[#F6EEF0] opacity-60'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isDone
                      ? 'bg-[#6B2737] text-white'
                      : isUnlocked
                        ? 'bg-[#F8D5DC] text-[#6B2737]'
                        : 'bg-[#E5D8DB] text-[#8E777C]'
                  }`}
                >
                  {isDone ? (
                    <Check className="h-4 w-4" />
                  ) : isUnlocked ? (
                    chap.number === 0 ? '★' : chap.number === 9 ? '♥' : chap.number
                  ) : (
                    <Lock className="h-3.5 w-3.5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A45565]">
                      {chap.dateLabel}
                    </span>
                    {isCurrent && (
                      <span className="rounded-full bg-[#6B2737] px-2 py-0.5 text-[10px] font-semibold text-white">
                        Now
                      </span>
                    )}
                  </div>
                  <p className="truncate font-serif-story text-lg font-bold text-[#3D1520]">
                    {chap.title}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            onRestartStory()
            onClose()
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#DFB9C1] bg-white py-3 text-sm font-semibold text-[#6B2737] active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4" /> Start Our Story From Beginning
        </button>
      </motion.div>
    </div>
  )
}

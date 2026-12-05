import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, CloudRain, HeartHandshake } from 'lucide-react'
import { FloatingParticles } from '../common/FloatingParticles'
import { HerCharacter, HimCharacter } from '../common/Characters'
import { ChapterPhotoSnippet } from '../common/ChapterPhotoSnippet'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface Chapter7Props {
  photos: AlbumPhoto[]
  onOpenAlbum: (ch: ChapterId) => void
  onComplete: () => void
}

interface ReflectionCard {
  id: string
  title: string
  whatHappened: string
  whatILearned: string
}

const REFLECTION_CARDS: ReflectionCard[] = [
  {
    id: 'friends',
    title: '1. Female Friends & First Relationship',
    whatHappened:
      'I had quite a few female friends, and sometimes other girls would show interest in me. I had never been in a relationship before, so I didn’t understand how these situations worked.',
    whatILearned:
      'What I learned: Being in a relationship means being mindful of boundaries and noticing things from your partner’s eyes, not just my own.',
  },
  {
    id: 'feelings',
    title: '2. Your Discomfort & Jealousy',
    whatHappened:
      'Sometimes you would get upset and feel uncomfortable or jealous, and at first I wouldn’t understand why.',
    whatILearned:
      'What I learned: Later, after thinking about everything, I started realising what I had done wrong — things that seemed normal to me could still hurt you or make you uncomfortable.',
  },
  {
    id: 'azgar',
    title: '3. The Azgar Incident & Blocking You',
    whatHappened:
      'There was the Azgar incident. I got extremely angry over a situation involving him, and things went so far that I even blocked you.',
    whatILearned:
      'What I learned: Looking back, I know that wasn’t the right way to handle things. My anger got the better of me, and instead of communicating properly, I reacted.',
  },
  {
    id: 'together',
    title: '4. Almost Breaking Up — & Choosing To Learn',
    whatHappened:
      'We almost reached the point of breaking up. It hurt both of us deeply. Yet somehow, we sorted things out again.',
    whatILearned:
      'What I learned: Every time we went through something difficult, I learned a little more about you, about myself, and about what being together actually means.',
  },
]

export const Chapter7RainyDay: React.FC<Chapter7Props> = ({
  photos,
  onOpenAlbum,
  onComplete,
}) => {
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const allOpened = openedIds.length === REFLECTION_CARDS.length

  const toggleCard = (id: string) => {
    setExpandedId((curr) => (curr === id ? null : id))
    if (!openedIds.includes(id)) {
      setOpenedIds((prev) => [...prev, id])
    }
  }

  return (
    <div className="relative min-h-[calc(100vh-56px)] overflow-x-clip bg-gradient-to-b from-[#3E4859] via-[#596173] to-[#877D8E] px-4 pb-16 pt-4 text-[#F6F2F4]">
      <FloatingParticles variant="rain" count={allOpened ? 8 : 22} />

      <div className="relative z-20 mx-auto max-w-[390px] space-y-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-widest uppercase text-[#DCE3ED]">
            Chapter 7 • Through The Storms
          </span>
          <h2 className="mt-1 font-serif-story text-2xl font-bold leading-tight text-white">
            The Fights, The Jealousy &amp; The Learning
          </h2>
        </div>

        {/* Illustrated Rainy Day Scene */}
        <div className="relative h-52 w-full overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-[#495365] via-[#656E80] to-[#837E8F] shadow-xl">
          <svg viewBox="0 0 380 200" className="h-full w-full">
            {/* Soft Overcast Clouds */}
            <ellipse cx="90" cy="40" rx="70" ry="22" fill="rgba(220,228,238,0.22)" />
            <ellipse cx="270" cy="34" rx="85" ry="24" fill="rgba(220,228,238,0.2)" />
            {/* Wet Pavement & Puddle Reflections */}
            <rect x="0" y="156" width="380" height="44" fill="#3C4252" />
            <ellipse cx="115" cy="182" rx="44" ry="7" fill="rgba(255,255,255,0.12)" />
            <ellipse cx="265" cy="184" rx="42" ry="6" fill="rgba(255,255,255,0.12)" />
          </svg>

          {/* Two Characters standing apart — slowly moving closer when all cards are reflected upon */}
          <motion.div
            animate={{ left: allOpened ? '31%' : '12%' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-5"
          >
            <HimCharacter
              mood={allOpened ? 'happy' : 'sad'}
              outfit="rainy"
              facing="right"
              className="h-28 w-20"
            />
          </motion.div>

          <motion.div
            animate={{ right: allOpened ? '31%' : '12%' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-5"
          >
            <HerCharacter
              mood={allOpened ? 'shy' : 'upset'}
              outfit="rainy"
              facing="left"
              className="h-28 w-20"
            />
          </motion.div>

          <div className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1 text-[11px] text-[#E8EEF5] backdrop-blur-xs">
            <CloudRain className="h-3.5 w-3.5" />
            <span>
              {allOpened
                ? 'The rain softened as we understood each other'
                : `${openedIds.length}/${REFLECTION_CARDS.length} Reflections Opened`}
            </span>
          </div>
        </div>

        {/* Respectful Interactive Reflection Memory Cards */}
        <div className="space-y-2.5">
          {REFLECTION_CARDS.map((card) => {
            const isOpened = openedIds.includes(card.id)
            const isExpanded = expandedId === card.id
            return (
              <div
                key={card.id}
                className="overflow-hidden rounded-2xl border border-white/20 bg-[#2F3746]/85 backdrop-blur-md shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition active:bg-white/5"
                >
                  <span className="text-sm font-bold text-white">{card.title}</span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                      isOpened ? 'bg-[#D98892] text-white' : 'bg-white/15 text-white/80'
                    }`}
                  >
                    {isOpened ? <Check className="h-3.5 w-3.5" /> : '+'}
                  </span>
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-2 border-t border-white/10 px-4 pb-4 pt-3 text-xs leading-relaxed"
                  >
                    <p className="text-[#E6ECF3]">{card.whatHappened}</p>
                    <p className="rounded-xl bg-white/10 p-2.5 font-medium text-[#FFDCE2]">
                      {card.whatILearned}
                    </p>
                  </motion.div>
                )}
              </div>
            )
          })}
        </div>

        {/* Final Reflection & Continuation */}
        {allOpened && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 rounded-3xl border border-white/25 bg-[#2A303D]/90 p-5 text-center shadow-xl"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-[#FFD6DF]">
              <HeartHandshake className="h-5 w-5" />
            </div>

            <p className="font-hand text-2xl leading-relaxed text-[#FFF3F0]">
              &ldquo;We weren&apos;t perfect.
              <br />
              <br />
              We were two people trying to understand each other, sometimes succeeding and sometimes
              making a complete mess of things.
              <br />
              <br />
              But we kept learning.&rdquo;
            </p>

            <div className="text-[#3B1F27]">
              <ChapterPhotoSnippet
                chapterId="ch7"
                photos={photos}
                label="Growing Together"
                onOpenAlbum={onOpenAlbum}
              />
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F4ECEE] py-4 text-xs font-bold tracking-widest uppercase text-[#3B2632] shadow-md active:scale-[0.98]"
            >
              <span>Continue to Chapter 8</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

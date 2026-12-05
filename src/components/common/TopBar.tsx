import React from 'react'
import { BookOpen, Calendar, Images, Sparkles } from 'lucide-react'
import { CHAPTERS, SECRET_SURPRISES } from '../../data/letterText'
import type { ChapterId } from '../../types/story'
import { MusicPlayer } from './MusicPlayer'

interface TopBarProps {
  currentChapter: ChapterId
  discoveredCount: number
  albumCount: number
  isPlaying: boolean
  isMuted: boolean
  volume: number
  trackId: string
  onOpenChapters: () => void
  onOpenAlbum: () => void
  onOpenSecrets: () => void
  onTogglePlay: () => void
  onToggleMute: () => void
  onVolumeChange: (v: number) => void
  onSelectTrack: (id: string) => void
}

export const TopBar: React.FC<TopBarProps> = ({
  currentChapter,
  discoveredCount,
  albumCount,
  isPlaying,
  isMuted,
  volume,
  trackId,
  onOpenChapters,
  onOpenAlbum,
  onOpenSecrets,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onSelectTrack,
}) => {
  const meta = CHAPTERS.find((c) => c.id === currentChapter) || CHAPTERS[0]
  const isDark =
    currentChapter === 'ch3' ||
    currentChapter === 'ch4' ||
    currentChapter === 'ch7' ||
    currentChapter === 'final'

  return (
    <header
      className={`sticky top-0 z-30 flex items-center justify-between gap-1.5 px-3 py-2 backdrop-blur-md transition-colors ${
        isDark
          ? 'border-b border-white/15 bg-[#2A1420]/75 text-[#FFF5EE]'
          : 'border-b border-[#E9C8CE]/70 bg-[#FFF8F0]/90 text-[#4A1A25]'
      }`}
    >
      {/* Historical Date Counter & Chapter Trigger */}
      <button
        type="button"
        onClick={onOpenChapters}
        className={`flex min-w-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-left transition active:scale-95 ${
          isDark ? 'bg-white/10 hover:bg-white/15' : 'bg-[#FBE6E8] hover:bg-[#F7D7DC]'
        }`}
      >
        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#E07A8B]" />
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold tracking-wide uppercase">
            {meta.dateLabel}
          </p>
          <p className="truncate text-[9.5px] opacity-75">
            {meta.number === 0
              ? 'Our Story'
              : meta.number === 9
                ? 'Final Chapter'
                : `Ch. ${meta.number}/8`}
          </p>
        </div>
        <BookOpen className="ml-0.5 h-3 w-3 shrink-0 opacity-70" />
      </button>

      {/* Right Utility Buttons + Compact Music Player */}
      <div className="flex shrink-0 items-center gap-1">
        <MusicPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          trackId={trackId}
          isDark={isDark}
          onTogglePlay={onTogglePlay}
          onToggleMute={onToggleMute}
          onVolumeChange={onVolumeChange}
          onSelectTrack={onSelectTrack}
        />

        <button
          type="button"
          onClick={onOpenSecrets}
          aria-label="Secret surprises"
          className={`flex items-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-semibold transition active:scale-95 ${
            isDark ? 'bg-white/10 text-[#FFE5A5]' : 'bg-[#FFF0DB] text-[#9A5B13]'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>
            {discoveredCount}/{SECRET_SURPRISES.length}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenAlbum}
          aria-label="Our Memory Album"
          className={`flex items-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-semibold transition active:scale-95 ${
            isDark ? 'bg-white/10 text-[#FFD6DF]' : 'bg-[#FBE6E8] text-[#6B2737]'
          }`}
        >
          <Images className="h-3 w-3" />
          <span>{albumCount}</span>
        </button>
      </div>
    </header>
  )
}

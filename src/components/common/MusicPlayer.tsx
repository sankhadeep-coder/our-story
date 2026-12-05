import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Pause, Play, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react'
import { MUSIC_TRACKS } from '../../utils/audioEngine'

interface MusicPlayerProps {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  trackId: string
  isDark?: boolean
  onTogglePlay: () => void
  onToggleMute: () => void
  onVolumeChange: (v: number) => void
  onSelectTrack: (id: string) => void
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  isMuted,
  volume,
  trackId,
  isDark = false,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onSelectTrack,
}) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="relative">
      {/* Compact TopBar Pill */}
      <div
        className={`flex items-center gap-1 rounded-full px-1.5 py-1 transition ${
          isDark ? 'bg-white/10 text-[#FFE5D6]' : 'bg-[#FBE6E8] text-[#6B2737]'
        }`}
      >
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play romantic music'}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6B2737] text-white transition active:scale-90"
        >
          {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="ml-0.5 h-3 w-3" />}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label="Open soundtrack options"
          className="flex items-center gap-0.5 pr-1 text-[11px] font-semibold"
        >
          <Music className={`h-3.5 w-3.5 ${isPlaying ? 'animate-pulse' : ''}`} />
          {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </button>
      </div>

      {/* Dropdown Sheet */}
      <AnimatePresence>
        {expanded && (
          <>
            <div
              className="fixed inset-0 z-30"
              onClick={() => setExpanded(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              className="absolute right-0 top-10 z-40 w-64 rounded-2xl border border-[#E8C5CC] bg-[#FFF8F2]/98 p-3.5 text-[#4A1A25] shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#9A4B5C]">
                  Soundtrack
                </span>
                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                  className="rounded-lg p-1.5 text-[#6B2737] hover:bg-[#F9E3E6]"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>

              {/* Volume slider */}
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[11px] text-[#7D4D58]">Vol</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="h-1.5 w-full accent-[#6B2737]"
                  aria-label="Music volume"
                />
              </div>

              {/* Track list */}
              <div className="mt-3 space-y-1.5">
                {MUSIC_TRACKS.map((track) => {
                  const active = track.id === trackId
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => onSelectTrack(track.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        active
                          ? 'bg-[#6B2737] text-white'
                          : 'bg-[#FCEEEF] text-[#5C2B36] hover:bg-[#F8DCE0]'
                      }`}
                    >
                      <div>
                        <p className="font-semibold">{track.title}</p>
                        <p className={`text-[10px] ${active ? 'text-white/80' : 'text-[#8D5A66]'}`}>
                          {track.mood}
                        </p>
                      </div>
                      {active && isPlaying && (
                        <span className="text-[10px] font-bold uppercase tracking-wider">Playing</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

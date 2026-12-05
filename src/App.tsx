import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { CHAPTER_ORDER } from './data/letterText'
import type { AlbumPhoto, ChapterId, StoryProgress } from './types/story'
import { audioEngine, MUSIC_TRACKS } from './utils/audioEngine'
import {
  DEFAULT_PROGRESS,
  deleteAlbumPhoto,
  loadAlbumPhotos,
  loadProgress,
  saveAlbumPhoto,
  saveProgress,
} from './utils/storage'
import { TopBar } from './components/common/TopBar'
import { MusicPlayer } from './components/common/MusicPlayer'
import { ChapterMapModal } from './components/common/ChapterMapModal'
import { MemoryAlbumModal } from './components/common/MemoryAlbumModal'
import { SecretsModal } from './components/common/SecretsModal'
import { LandingScene } from './components/scenes/LandingScene'
import { Chapter1Bedroom } from './components/scenes/Chapter1Bedroom'
import { Chapter2Station } from './components/scenes/Chapter2Station'
import { Chapter3Confession } from './components/scenes/Chapter3Confession'
import { Chapter4DurgaPuja } from './components/scenes/Chapter4DurgaPuja'
import { Chapter5Mistake } from './components/scenes/Chapter5Mistake'
import { Chapter6Scrapbook } from './components/scenes/Chapter6Scrapbook'
import { Chapter7RainyDay } from './components/scenes/Chapter7RainyDay'
import { Chapter8OurStation } from './components/scenes/Chapter8OurStation'
import { FinalChapterLetter } from './components/scenes/FinalChapterLetter'

export function App() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState<StoryProgress>(() => loadProgress())
  const [photos, setPhotos] = useState<AlbumPhoto[]>([])
  const [transitioning, setTransitioning] = useState(false)

  // Modals
  const [showChapters, setShowChapters] = useState(false)
  const [albumChapter, setAlbumChapter] = useState<ChapterId | null>(null)
  const [showSecrets, setShowSecrets] = useState(false)

  // Audio state (never autoplays before user gesture)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.45)
  const [trackId, setTrackId] = useState(MUSIC_TRACKS[0].id)

  useEffect(() => {
    let mounted = true
    const init = async () => {
      const loadedPhotos = await loadAlbumPhotos()
      if (mounted) {
        setPhotos(loadedPhotos)
        setTimeout(() => {
          if (mounted) setLoading(false)
        }, 650)
      }
    }
    void init()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const goToChapter = (target: ChapterId, cinematic = false) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (cinematic) {
      setTransitioning(true)
      setTimeout(() => {
        setProgress((prev) => ({
          ...prev,
          currentChapter: target,
          unlockedChapters: prev.unlockedChapters.includes(target)
            ? prev.unlockedChapters
            : [...prev.unlockedChapters, target],
        }))
        setTimeout(() => setTransitioning(false), 550)
      }, 450)
    } else {
      setProgress((prev) => ({
        ...prev,
        currentChapter: target,
        unlockedChapters: prev.unlockedChapters.includes(target)
          ? prev.unlockedChapters
          : [...prev.unlockedChapters, target],
      }))
    }
  }

  const completeChapter = (currentId: ChapterId) => {
    const idx = CHAPTER_ORDER.indexOf(currentId)
    const nextId = CHAPTER_ORDER[idx + 1]
    if (!nextId) return

    setProgress((prev) => ({
      ...prev,
      currentChapter: nextId,
      completedChapters: prev.completedChapters.includes(currentId)
        ? prev.completedChapters
        : [...prev.completedChapters, currentId],
      unlockedChapters: prev.unlockedChapters.includes(nextId)
        ? prev.unlockedChapters
        : [...prev.unlockedChapters, nextId],
    }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStartFromLanding = () => {
    // User clicked [ RELIVE OUR STORY ] — safe user gesture to begin optional gentle music
    if (!isPlaying) {
      audioEngine.start(trackId)
      setIsPlaying(true)
    }
    goToChapter('ch1', true)
  }

  const handleRestartStory = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      currentChapter: 'ch1',
      unlockedChapters: prev.unlockedChapters, // allow replaying unlocked chapters freely
      discoveredSecrets: prev.discoveredSecrets,
      birthdayUnlocked: prev.birthdayUnlocked,
    }))
    goToChapter('ch1', true)
  }

  const handleDiscoverSecret = (secretId: string) => {
    setProgress((prev) =>
      prev.discoveredSecrets.includes(secretId)
        ? prev
        : { ...prev, discoveredSecrets: [...prev.discoveredSecrets, secretId] },
    )
  }

  const handleAddPhoto = async (photo: AlbumPhoto) => {
    await saveAlbumPhoto(photo)
    setPhotos((prev) => [...prev, photo])
  }

  const handleDeletePhoto = async (id: string) => {
    await deleteAlbumPhoto(id)
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.pause()
      setIsPlaying(false)
    } else {
      audioEngine.start(trackId)
      setIsPlaying(true)
    }
  }

  const handleToggleMute = () => {
    const next = !isMuted
    setIsMuted(next)
    audioEngine.setMuted(next)
  }

  const handleVolumeChange = (v: number) => {
    setVolume(v)
    if (isMuted && v > 0) {
      setIsMuted(false)
      audioEngine.setMuted(false)
    }
    audioEngine.setVolume(v)
  }

  const handleSelectTrack = (id: string) => {
    setTrackId(id)
    audioEngine.setTrack(id)
    if (!isPlaying) {
      audioEngine.start(id)
      setIsPlaying(true)
    }
  }

  const hasSavedProgress =
    progress.completedChapters.length > 0 ||
    (progress.currentChapter !== 'landing' && progress.currentChapter !== 'ch1')

  return (
    <div className="min-h-screen w-full bg-[#241118] flex justify-center">
      {/* Mobile-First Storybook Stage (360px - 430px primary) */}
      <div className="relative min-h-screen w-full max-w-[430px] overflow-x-hidden bg-[#FFF8F0] shadow-2xl">
        {/* Loading Splash */}
        <AnimatePresence>
          {loading && (
            <motion.div
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="fixed inset-0 z-50 mx-auto flex max-w-[430px] flex-col items-center justify-center bg-[#FFF5EC] text-[#6B2737]"
            >
              <motion.div
                animate={{ scale: [1, 1.18, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                <Heart className="h-10 w-10 text-[#C83E4D]" fill="currentColor" />
              </motion.div>
              <p className="mt-3 font-serif-story text-2xl font-bold">OUR STORY ❤️</p>
              <p className="mt-1 text-xs text-[#8D5A66]">Opening our memories for Sayantika...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic Time-Travel Transition Overlay */}
        <AnimatePresence>
          {transitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 mx-auto flex max-w-[430px] flex-col items-center justify-center bg-[#3B1723] text-center text-[#FFF3E6] px-6"
            >
              <motion.p
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-serif-story text-3xl font-bold"
              >
                5th August...
              </motion.p>
              <p className="mt-2 font-hand text-2xl text-[#FAD0D8]">
                Travelling back to where it all started ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Persistent Top Date & Utility Bar */}
        <TopBar
          currentChapter={progress.currentChapter}
          discoveredCount={progress.discoveredSecrets.length}
          albumCount={photos.length}
          onOpenChapters={() => setShowChapters(true)}
          onOpenAlbum={() =>
            setAlbumChapter(progress.currentChapter === 'landing' ? 'ch1' : progress.currentChapter)
          }
          onOpenSecrets={() => setShowSecrets(true)}
        />

        {/* Active Scene */}
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={progress.currentChapter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {progress.currentChapter === 'landing' && (
                <LandingScene
                  hasSavedProgress={hasSavedProgress}
                  onStart={handleStartFromLanding}
                  onResume={() => {
                    const lastUnlocked =
                      progress.unlockedChapters[progress.unlockedChapters.length - 1] || 'ch1'
                    goToChapter(lastUnlocked, false)
                  }}
                />
              )}

              {progress.currentChapter === 'ch1' && (
                <Chapter1Bedroom
                  discoveredSecrets={progress.discoveredSecrets}
                  photos={photos}
                  onDiscoverSecret={handleDiscoverSecret}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch1')}
                />
              )}

              {progress.currentChapter === 'ch2' && (
                <Chapter2Station
                  discoveredSecrets={progress.discoveredSecrets}
                  photos={photos}
                  onDiscoverSecret={handleDiscoverSecret}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch2')}
                />
              )}

              {progress.currentChapter === 'ch3' && (
                <Chapter3Confession
                  discoveredSecrets={progress.discoveredSecrets}
                  photos={photos}
                  onDiscoverSecret={handleDiscoverSecret}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch3')}
                />
              )}

              {progress.currentChapter === 'ch4' && (
                <Chapter4DurgaPuja
                  photos={photos}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch4')}
                />
              )}

              {progress.currentChapter === 'ch5' && (
                <Chapter5Mistake
                  photos={photos}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch5')}
                />
              )}

              {progress.currentChapter === 'ch6' && (
                <Chapter6Scrapbook
                  discoveredSecrets={progress.discoveredSecrets}
                  photos={photos}
                  onDiscoverSecret={handleDiscoverSecret}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch6')}
                />
              )}

              {progress.currentChapter === 'ch7' && (
                <Chapter7RainyDay
                  photos={photos}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch7')}
                />
              )}

              {progress.currentChapter === 'ch8' && (
                <Chapter8OurStation
                  photos={photos}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onComplete={() => completeChapter('ch8')}
                />
              )}

              {progress.currentChapter === 'final' && (
                <FinalChapterLetter
                  discoveredSecrets={progress.discoveredSecrets}
                  photos={photos}
                  birthdayUnlocked={progress.birthdayUnlocked}
                  onDiscoverSecret={handleDiscoverSecret}
                  onOpenAlbum={(ch) => setAlbumChapter(ch)}
                  onUnlockBirthday={() =>
                    setProgress((prev) => ({
                      ...prev,
                      birthdayUnlocked: true,
                      completedChapters: prev.completedChapters.includes('final')
                        ? prev.completedChapters
                        : [...prev.completedChapters, 'final'],
                    }))
                  }
                  onRestartStory={handleRestartStory}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Floating Music Player */}
        <MusicPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          trackId={trackId}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
          onVolumeChange={handleVolumeChange}
          onSelectTrack={handleSelectTrack}
        />

        {/* Modals */}
        <AnimatePresence>
          {showChapters && (
            <ChapterMapModal
              currentChapter={progress.currentChapter}
              unlockedChapters={progress.unlockedChapters}
              completedChapters={progress.completedChapters}
              onSelectChapter={(id) => goToChapter(id, false)}
              onRestartStory={handleRestartStory}
              onClose={() => setShowChapters(false)}
            />
          )}

          {albumChapter && (
            <MemoryAlbumModal
              photos={photos}
              initialChapter={albumChapter}
              onAddPhoto={handleAddPhoto}
              onDeletePhoto={handleDeletePhoto}
              onClose={() => setAlbumChapter(null)}
            />
          )}

          {showSecrets && (
            <SecretsModal
              discoveredSecrets={progress.discoveredSecrets}
              onClose={() => setShowSecrets(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App

export type ChapterId =
  | 'landing'
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ch5'
  | 'ch6'
  | 'ch7'
  | 'ch8'
  | 'final'

export interface ChapterMeta {
  id: ChapterId
  number: number // 0 for landing, 1..8, 9 for final
  title: string
  shortTitle: string
  dateLabel: string
  subtitle: string
  themeGradient: string
  accentColor: string
}

export interface SecretSurprise {
  id: string
  chapterId: ChapterId
  title: string
  icon: 'flower' | 'heart' | 'star' | 'letter'
  message: string
}

export interface AlbumPhoto {
  id: string
  chapterId: ChapterId
  caption: string
  dataUrl: string
  addedAt: number
}

export interface StoryProgress {
  currentChapter: ChapterId
  unlockedChapters: ChapterId[]
  completedChapters: ChapterId[]
  discoveredSecrets: string[]
  birthdayUnlocked: boolean
}

export interface MusicTrack {
  id: string
  title: string
  mood: string
  tempoBpm: number
}

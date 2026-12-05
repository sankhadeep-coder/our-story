import type { AlbumPhoto, ChapterId, StoryProgress } from '../types/story'

const PROGRESS_KEY = 'our_story_sayantika_progress_v1'
const ALBUM_FALLBACK_KEY = 'our_story_sayantika_album_v1'
const DB_NAME = 'OurStoryMemoryAlbumDB'
const STORE_NAME = 'photos'

export const DEFAULT_PROGRESS: StoryProgress = {
  currentChapter: 'landing',
  unlockedChapters: ['landing', 'ch1'],
  completedChapters: [],
  discoveredSecrets: [],
  birthdayUnlocked: false,
}

export function loadProgress(): StoryProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<StoryProgress>
    return {
      currentChapter: parsed.currentChapter ?? 'landing',
      unlockedChapters: Array.isArray(parsed.unlockedChapters) && parsed.unlockedChapters.length > 0
        ? (parsed.unlockedChapters as ChapterId[])
        : ['landing', 'ch1'],
      completedChapters: Array.isArray(parsed.completedChapters)
        ? (parsed.completedChapters as ChapterId[])
        : [],
      discoveredSecrets: Array.isArray(parsed.discoveredSecrets) ? parsed.discoveredSecrets : [],
      birthdayUnlocked: Boolean(parsed.birthdayUnlocked),
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(progress: StoryProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  } catch {
    // ignore storage errors
  }
}

// IndexedDB for Memory Album photos (supports multi-megabyte photos without localStorage quota issues)
function openAlbumDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function loadAlbumPhotos(): Promise<AlbumPhoto[]> {
  try {
    const db = await openAlbumDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const store = tx.objectStore(STORE_NAME)
      const req = store.getAll()
      req.onsuccess = () => {
        const items = (req.result as AlbumPhoto[]) || []
        items.sort((a, b) => a.addedAt - b.addedAt)
        resolve(items)
      }
      req.onerror = () => reject(req.error)
    })
  } catch {
    try {
      const raw = localStorage.getItem(ALBUM_FALLBACK_KEY)
      return raw ? (JSON.parse(raw) as AlbumPhoto[]) : []
    } catch {
      return []
    }
  }
}

export async function saveAlbumPhoto(photo: AlbumPhoto): Promise<void> {
  try {
    const db = await openAlbumDB()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).put(photo)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    const existing = await loadAlbumPhotos()
    const next = [...existing.filter((p) => p.id !== photo.id), photo]
    localStorage.setItem(ALBUM_FALLBACK_KEY, JSON.stringify(next))
  }
}

export async function deleteAlbumPhoto(id: string): Promise<void> {
  try {
    const db = await openAlbumDB()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).delete(id)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    const existing = await loadAlbumPhotos()
    const next = existing.filter((p) => p.id !== id)
    localStorage.setItem(ALBUM_FALLBACK_KEY, JSON.stringify(next))
  }
}

// Resize uploaded images gently so mobile browsers stay fast and smooth
export function compressImageFile(file: File, maxDimension = 1080): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(reader.result as string)
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      img.onerror = () => reject(new Error('Image load failed'))
      img.src = reader.result as string
    }
    reader.onerror = () => reject(new Error('File read failed'))
    reader.readAsDataURL(file)
  })
}

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Heart, Plus, Trash2, X } from 'lucide-react'
import { CHAPTERS } from '../../data/letterText'
import type { AlbumPhoto, ChapterId } from '../../types/story'
import { compressImageFile } from '../../utils/storage'

interface MemoryAlbumModalProps {
  photos: AlbumPhoto[]
  initialChapter?: ChapterId
  onAddPhoto: (photo: AlbumPhoto) => Promise<void>
  onDeletePhoto: (id: string) => Promise<void>
  onClose: () => void
}

const ALBUM_CHAPTERS = CHAPTERS.filter((c) => c.id !== 'landing')

export const MemoryAlbumModal: React.FC<MemoryAlbumModalProps> = ({
  photos,
  initialChapter = 'ch1',
  onAddPhoto,
  onDeletePhoto,
  onClose,
}) => {
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>(
    initialChapter === 'landing' ? 'ch1' : initialChapter,
  )
  const [caption, setCaption] = useState('')
  const [uploading, setUploading] = useState(false)

  const chapterPhotos = photos.filter((p) => p.chapterId === selectedChapter)
  const activeMeta = ALBUM_CHAPTERS.find((c) => c.id === selectedChapter) || ALBUM_CHAPTERS[0]

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const dataUrl = await compressImageFile(file)
      const photo: AlbumPhoto = {
        id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        chapterId: selectedChapter,
        caption: caption.trim() || `${activeMeta.shortTitle} memory ❤️`,
        dataUrl,
        addedAt: Date.now(),
      }
      await onAddPhoto(photo)
      setCaption('')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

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
        className="max-h-[88vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl border border-[#ECCBD2] bg-[#FFF8F2] p-5 text-[#4A1A25] shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#B36070]">
              Scrapbook Gallery
            </p>
            <h2 className="font-serif-story text-2xl font-bold">Our Memory Album</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close memory album"
            className="rounded-full bg-[#F9E3E6] p-2 text-[#6B2737]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Chapter Filter Pills */}
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-2">
          {ALBUM_CHAPTERS.map((ch) => {
            const count = photos.filter((p) => p.chapterId === ch.id).length
            const active = ch.id === selectedChapter
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChapter(ch.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#6B2737] text-white'
                    : 'bg-[#FCEAED] text-[#6B2737] hover:bg-[#F8DCE1]'
                }`}
              >
                {ch.shortTitle} {count > 0 ? `(${count})` : ''}
              </button>
            )
          })}
        </div>

        {/* Add Photo Box */}
        <div className="mt-3 rounded-2xl border border-dashed border-[#DFB3BD] bg-white/80 p-3.5">
          <p className="text-xs font-semibold text-[#5E2836]">
            Add a real photo to <span className="underline">{activeMeta.title}</span>
          </p>
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a sweet caption (optional)..."
            className="mt-2 w-full rounded-xl border border-[#EED3D8] bg-[#FFFDF9] px-3 py-2 text-xs text-[#4A1A25] placeholder:text-[#A9848D] focus:border-[#6B2737] focus:outline-none"
          />
          <label className="mt-2.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#6B2737] py-2.5 text-xs font-semibold text-white transition active:scale-[0.98]">
            <Plus className="h-4 w-4" />
            <span>{uploading ? 'Saving Photo...' : 'Upload Photograph'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={handleFileChange}
            />
          </label>
        </div>

        {/* Photos or Illustrated Placeholder Frame */}
        <div className="mt-4 space-y-4">
          {chapterPhotos.length === 0 ? (
            <div className="mx-auto max-w-[290px] rotate-[-1deg] rounded-sm border border-[#EAD4D9] bg-white p-3 pb-5 shadow-md">
              <div className="flex h-44 flex-col items-center justify-center rounded-xs bg-gradient-to-br from-[#FDE7DF] via-[#FAD2D8] to-[#F5B9C4] p-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#9B3B52] shadow-xs">
                  <Camera className="h-6 w-6" />
                </div>
                <p className="mt-2.5 font-hand text-xl font-semibold text-[#6B2737]">
                  Waiting for our photo here
                </p>
                <p className="mt-1 text-[11px] text-[#7D4956]">
                  Upload a picture from {activeMeta.dateLabel} to frame it in this chapter.
                </p>
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-hand text-lg text-[#5C2B36]">{activeMeta.shortTitle}</span>
                <Heart className="h-4 w-4 text-[#D96B82]" />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {chapterPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`relative rounded-sm border border-[#EAD4D9] bg-white p-2.5 pb-4 shadow-md ${
                    index % 2 === 0 ? 'rotate-[-0.8deg]' : 'rotate-[0.8deg]'
                  }`}
                >
                  <img
                    src={photo.dataUrl}
                    alt={photo.caption}
                    className="max-h-64 w-full rounded-xs object-cover"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                    <p className="font-hand text-xl text-[#4A1A25]">{photo.caption}</p>
                    <button
                      type="button"
                      onClick={() => void onDeletePhoto(photo.id)}
                      aria-label="Remove photo"
                      className="rounded-lg p-1.5 text-[#A45565] hover:bg-[#FCE8EB]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

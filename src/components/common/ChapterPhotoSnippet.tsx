import React from 'react'
import { Camera } from 'lucide-react'
import type { AlbumPhoto, ChapterId } from '../../types/story'

interface ChapterPhotoSnippetProps {
  chapterId: ChapterId
  photos: AlbumPhoto[]
  label: string
  onOpenAlbum: (chapterId: ChapterId) => void
}

export const ChapterPhotoSnippet: React.FC<ChapterPhotoSnippetProps> = ({
  chapterId,
  photos,
  label,
  onOpenAlbum,
}) => {
  const chapterPhoto = photos.find((p) => p.chapterId === chapterId)

  return (
    <button
      type="button"
      onClick={() => onOpenAlbum(chapterId)}
      className="group relative mx-auto block w-full max-w-[270px] rotate-[-1deg] rounded-sm border border-[#EAD0D6] bg-white p-2.5 pb-4 text-left shadow-md transition hover:rotate-0 active:scale-[0.98]"
    >
      {/* Washi tape accent */}
      <div className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[2deg] bg-[#F4C4C9]/75" />

      {chapterPhoto ? (
        <>
          <img
            src={chapterPhoto.dataUrl}
            alt={chapterPhoto.caption}
            className="h-36 w-full rounded-xs object-cover"
          />
          <p className="mt-2 font-hand text-lg text-[#4A1A25]">{chapterPhoto.caption}</p>
        </>
      ) : (
        <div className="flex h-24 items-center gap-3 rounded-xs bg-gradient-to-br from-[#FDE8DF] to-[#FAD4DC] px-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-[#8B3A4A]">
            <Camera className="h-5 w-5" />
          </div>
          <div>
            <p className="font-hand text-lg font-bold leading-tight text-[#5E2836]">{label}</p>
            <p className="text-[11px] text-[#7D4956]">Tap to add a photo from this memory</p>
          </div>
        </div>
      )}
    </button>
  )
}

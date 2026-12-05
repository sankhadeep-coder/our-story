import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface TouchControlsProps {
  onMoveLeft: () => void
  onMoveRight: () => void
  hint?: string
}

export const TouchControls: React.FC<TouchControlsProps> = ({
  onMoveLeft,
  onMoveRight,
  hint = 'Tap arrows or tap anywhere on the path to walk',
}) => {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onMoveLeft}
          aria-label="Walk left"
          className="flex h-12 w-20 items-center justify-center gap-1.5 rounded-2xl border border-[#E8C5CC] bg-white/90 text-sm font-semibold text-[#5B2331] shadow-sm active:scale-95 active:bg-[#FCE8EC]"
        >
          <ArrowLeft className="h-4 w-4" /> Left
        </button>
        <button
          type="button"
          onClick={onMoveRight}
          aria-label="Walk right"
          className="flex h-12 w-20 items-center justify-center gap-1.5 rounded-2xl border border-[#E8C5CC] bg-white/90 text-sm font-semibold text-[#5B2331] shadow-sm active:scale-95 active:bg-[#FCE8EC]"
        >
          Right <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <p className="text-[11px] text-[#7D4D58]">{hint}</p>
    </div>
  )
}

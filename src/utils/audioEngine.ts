import type { MusicTrack } from '../types/story'

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'sunset-piano',
    title: '5th August Sunset',
    mood: 'Warm Acoustic Chords',
    tempoBpm: 72,
  },
  {
    id: 'kolkata-evening',
    title: 'Kolkata Evening Bells',
    mood: 'Nostalgic Music Box',
    tempoBpm: 84,
  },
  {
    id: 'starlight-waltz',
    title: 'Under December Stars',
    mood: 'Soft Ambient Pad',
    tempoBpm: 66,
  },
]

// Gentle Web Audio API romantic synthesizer — works offline with zero external audio failures
class RomanticAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private timerId: number | null = null
  private isPlaying = false
  private isMuted = false
  private volume = 0.45
  private currentTrackId = 'sunset-piano'
  private step = 0

  private ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume * 0.25
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private playNote(freq: number, duration: number, type: OscillatorType = 'sine', gainAmount = 0.14, delay = 0) {
    const ctx = this.ctx
    const master = this.masterGain
    if (!ctx || !master) return

    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1800, now)

    env.gain.setValueAtTime(0.0001, now)
    env.gain.exponentialRampToValueAtTime(gainAmount, now + 0.06)
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(filter)
    filter.connect(env)
    env.connect(master)

    osc.start(now)
    osc.stop(now + duration + 0.05)
  }

  private tick() {
    if (!this.isPlaying || !this.ctx) return

    // Warm romantic chord progressions in F major / D minor / C major
    const progressions: Record<string, number[][]> = {
      'sunset-piano': [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0], // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0], // G6
      ],
      'kolkata-evening': [
        [293.66, 349.23, 440.0, 523.25], // Dm7
        [246.94, 293.66, 392.0, 493.88], // G/B
        [261.63, 329.63, 392.0, 523.25], // C
        [220.0, 261.63, 329.63, 440.0], // Am
      ],
      'starlight-waltz': [
        [174.61, 261.63, 349.23, 440.0], // F
        [164.81, 246.94, 329.63, 392.0], // Em
        [146.83, 220.0, 293.66, 349.23], // Dm
        [130.81, 196.0, 261.63, 329.63], // C
      ],
    }

    const chords = progressions[this.currentTrackId] || progressions['sunset-piano']
    const chordIdx = Math.floor(this.step / 4) % chords.length
    const arpIdx = this.step % 4
    const chord = chords[chordIdx]

    if (arpIdx === 0) {
      // Soft root bass
      this.playNote(chord[0] * 0.5, 2.6, 'sine', 0.16)
      // Gentle pad harmony
      this.playNote(chord[1], 2.2, 'triangle', 0.06)
    }

    const wave: OscillatorType =
      this.currentTrackId === 'kolkata-evening' ? 'sine' : 'triangle'
    const melodyFreq = chord[arpIdx] * (this.currentTrackId === 'kolkata-evening' ? 1.5 : 1)
    this.playNote(melodyFreq, 1.4, wave, 0.1)

    if (arpIdx === 2 && this.step % 8 === 2) {
      this.playNote(chord[3] * 2, 1.8, 'sine', 0.04, 0.12)
    }

    this.step += 1
  }

  start(trackId?: string) {
    if (trackId) this.currentTrackId = trackId
    const ctx = this.ensureContext()
    if (!ctx) return

    this.stopTimer()
    this.isPlaying = true
    const track = MUSIC_TRACKS.find((t) => t.id === this.currentTrackId) || MUSIC_TRACKS[0]
    const intervalMs = Math.round((60 / track.tempoBpm) * 1000 * 0.75)

    this.tick()
    this.timerId = window.setInterval(() => this.tick(), intervalMs)
  }

  pause() {
    this.isPlaying = false
    this.stopTimer()
  }

  private stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId)
      this.timerId = null
    }
  }

  setTrack(trackId: string) {
    this.currentTrackId = trackId
    this.step = 0
    if (this.isPlaying) {
      this.start(trackId)
    }
  }

  setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol))
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.volume * 0.25,
        this.ctx.currentTime,
        0.05,
      )
    }
  }

  setMuted(muted: boolean) {
    this.isMuted = muted
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.volume * 0.25,
        this.ctx.currentTime,
        0.05,
      )
    }
  }

  // Subtle chime when discovering a secret or unlocking a memory
  playChime() {
    const ctx = this.ensureContext()
    if (!ctx || this.isMuted) return
    this.playNote(523.25, 0.45, 'sine', 0.12, 0)
    this.playNote(659.25, 0.55, 'sine', 0.11, 0.09)
    this.playNote(783.99, 0.75, 'sine', 0.1, 0.18)
  }
}

export const audioEngine = new RomanticAudioEngine()

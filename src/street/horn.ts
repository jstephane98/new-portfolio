let ctx: AudioContext | null = null

/** Two short beeps, the Yaoundé taxi way of saying yes. */
export function honk() {
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    const now = ctx.currentTime
    for (const [start, length] of [[0, 0.11], [0.17, 0.2]]) {
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, now + start)
      gain.gain.linearRampToValueAtTime(0.07, now + start + 0.012)
      gain.gain.setValueAtTime(0.07, now + start + length)
      gain.gain.linearRampToValueAtTime(0, now + start + length + 0.05)
      gain.connect(ctx.destination)
      for (const hz of [415, 523]) {
        const o = ctx.createOscillator()
        o.type = 'square'; o.frequency.value = hz; o.connect(gain)
        o.start(now + start); o.stop(now + start + length + 0.06)
      }
    }
  } catch { /* no audio on this device */ }
}

export default function GradientBg() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-bg-base" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-violet/20 blur-[120px] animate-pulse-glow" />
      <div
        className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-brand-cyan/15 blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '1.5s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-brand-amber/10 blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '3s' }}
      />
      <div className="absolute inset-0 grid-bg opacity-40" />
    </div>
  )
}

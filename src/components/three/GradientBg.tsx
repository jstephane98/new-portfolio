// Page backdrop: one warm ember wash off the top edge, nothing else.
// Fixed and pointer-events-none so it never repaints on scroll.
export default function GradientBg() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-bg-base" />
      <div
        className="absolute inset-x-0 top-0 h-[70vh]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(224, 93, 48, 0.10), transparent 70%)',
        }}
      />
    </div>
  )
}

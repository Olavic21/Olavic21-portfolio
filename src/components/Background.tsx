/** Décor de fond discret : grille technologique et halos très faibles. */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="absolute -left-52 -top-52 h-[440px] w-[440px] rounded-full bg-cyan-500/[0.06] blur-[130px]" />
      <div className="absolute -bottom-52 -right-52 h-[440px] w-[440px] rounded-full bg-blue-600/[0.06] blur-[130px]" />
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  )
}

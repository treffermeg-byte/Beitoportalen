<div className="grid grid-cols-2 gap-2.5 mt-3">
  {turer.map((tur) => (
    <a
      key={tur.navn}
      href={tur.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-3.5 py-2.5 flex items-center justify-between gap-2 transition"
    >
      <span className="text-sm sm:text-base font-semibold flex items-center gap-2">
        <span>{tur.ikon}</span>
        <span>{tur.navn}</span>
      </span>
      <span className="text-white/70 group-hover:translate-x-0.5 transition-transform">
        →
      </span>
    </a>
  ))}
</div>

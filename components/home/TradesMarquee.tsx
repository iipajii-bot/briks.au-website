/**
 * The one moving strip on the homepage: trades we coordinate. Pure CSS, pauses on hover,
 * stops under reduced motion. Server component.
 */
const TRADES = [
  'Plumbing',
  'Electrical',
  'Locks and doors',
  'Hot water',
  'Roof leaks',
  'Gutters',
  'Blocked drains',
  'Garage doors',
  'Glazing',
  'Carpentry',
  'Painting',
  'Split systems',
  'Fencing',
  'Smoke alarms',
]

export default function TradesMarquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="m-0 flex shrink-0 list-none items-center gap-0 p-0 motion-safe:animate-[marquee_48s_linear_infinite] group-hover:[animation-play-state:paused]"
    >
      {TRADES.map((t) => (
        <li key={t} className="font-display flex items-center whitespace-nowrap px-6 text-[22px] font-bold text-[#1a1a1a] md:text-[28px]">
          {t}
          <span aria-hidden className="ml-12 inline-block h-2 w-2 rotate-45 bg-[#b89868]" />
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label="Trades we coordinate" className="group overflow-hidden border-b border-[#e2ddd3] bg-white py-6">
      <div className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
    </section>
  )
}

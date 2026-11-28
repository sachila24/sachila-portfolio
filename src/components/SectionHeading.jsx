export default function SectionHeading({ num, title, note }) {
  return (
    <div className="mb-14 flex flex-wrap items-end gap-x-6 gap-y-1">
      <h2 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
        <span className="mr-3 align-top font-mono text-base font-semibold text-orange sm:text-lg">
          {num}
        </span>
        {title}
      </h2>
      {note && <p className="-rotate-2 pb-2 font-hand text-2xl text-muted sm:text-3xl">{note}</p>}
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="wrap pb-10 pt-10">
      <p
        aria-hidden
        className="select-none text-center text-[clamp(4rem,17vw,14rem)] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:2px_rgb(var(--ink))]"
      >
        sachila
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink pt-6 text-sm">
        <p>
          Designed and hand-coded by me in Sri Lanka.{' '}
          <span className="font-hand text-xl text-orange">no templates, promise.</span>
        </p>
        <a href="#top" className="font-semibold hover:text-orange">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

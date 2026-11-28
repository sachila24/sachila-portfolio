const top = ['React', 'Kotlin', 'AWS Lambda', 'Node.js', 'DynamoDB', 'Next.js', 'Android', 'Tailwind']
const bottom = ['Debugging', 'Shipping', 'Deploying', 'Fixing prod', 'Testing', 'Building', 'Breaking', 'Fixing again']

function Tape({ items, className, reverse }) {
  const row = [...items, ...items]
  return (
    <div className={`absolute left-[-5%] w-[110%] border-y-2 border-ink py-3 ${className}`}>
      <div className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            <span className="px-6">{item}</span>
            <span className="text-orange">*</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative my-8 h-48 sm:h-52" aria-hidden>
      <Tape items={bottom} reverse className="top-[5.5rem] rotate-[2deg] bg-yellow text-night" />
      <Tape items={top} className="top-6 -rotate-[1.5deg] bg-ink text-bg" />
    </div>
  )
}

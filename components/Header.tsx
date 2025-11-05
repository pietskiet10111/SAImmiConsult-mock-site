import Link from 'next/link'

export default function Header() {
  return (
    <header className="mb-10">
      <nav className="flex items-center justify-between py-4 border-b border-zinc-200 dark:border-zinc-800">
        <Link href="/" className="font-semibold tracking-tight">SA Immi Consult Mock Site</Link>
        <div className="flex gap-4 text-sm">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
        </div>
      </nav>
    </header>
  )
}

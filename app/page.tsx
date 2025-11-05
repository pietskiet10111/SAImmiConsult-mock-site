import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Page() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-6">
      <Header />
      <main className="space-y-8">
        <section className="text-center py-16">
          <h1 className="text-4xl font-extrabold tracking-tight">SA Immi Consulting</h1>
          <p className="mt-4 text-zinc-500">Your immigration specialists.<br /> Ваши иммиграционные специалисты.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link href="/contact" className="rounded-xl bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:opacity-90">Связаться с нами</Link>
            <Link href="/about" className="rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900">О нас</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

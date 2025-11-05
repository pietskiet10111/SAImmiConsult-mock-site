import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-6">
      <Header />
      <main className="prose prose-zinc dark:prose-invert max-w-none">
        <h1 className="text-3xl font-bold text-green-700 dark:text-green-400 mb-6">
			ABOUT
		</h1>
        <p className="lead text-lg font-medium text-green-700 dark:text-green-400">
          <br /> 
		  We make South Africa closer and more accessible to you
		  <br /> <br /> 
		  Мы делаем ЮАР ближе и доступнее для вас
        </p>
      </main>
      <Footer />
    </div>
  )
}

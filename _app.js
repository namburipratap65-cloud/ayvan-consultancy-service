import '../styles/globals.css'
import Header from '../components/Header'

export default function App({ Component, pageProps }){
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto p-4">
        <Component {...pageProps} />
      </main>
    </div>
  )
}

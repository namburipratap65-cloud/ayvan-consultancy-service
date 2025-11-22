import Link from 'next/link'
export default function Header(){
  return (
    <header className="bg-white shadow p-4 mb-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/"><a className="text-2xl font-bold text-blue-700">AYVAN</a></Link>
        <nav className="space-x-4">
          <Link href="/properties"><a className="hover:underline">Properties</a></Link>
          <Link href="/post-property"><a className="hover:underline">Post Property</a></Link>
          <Link href="/dashboard"><a className="hover:underline">Dashboard</a></Link>
        </nav>
      </div>
    </header>
  )
}

import Link from 'next/link'

export default function Header(){
  return (
    <header className="w-full py-6" role="banner">
      <div className="container flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">Zercel Studio</Link>
        <nav className="space-x-6 text-sm text-muted hidden sm:flex" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

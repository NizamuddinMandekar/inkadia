import { Printer, Instagram, Twitter, Facebook } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <Printer className="w-4 h-4 text-fuchsia-400" />
          Inkadia
        </Link>

        <p className="text-xs text-white/40 text-center">
          © {new Date().getFullYear()} Inkadia. All rights reserved.
        </p>

        <div className="flex items-center gap-4 text-white/50">
          <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-white transition-colors">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}

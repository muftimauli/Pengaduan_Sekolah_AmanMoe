'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import NotificationBell from '@/components/notification-bell'
import { Menu, X } from 'lucide-react' // Pastikan lucide-react terinstall

export default function Navbar() {
  const { user, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  // Daftar menu
  const navLinks = [
    { label: 'Laporan Saya', href: '/laporan' },
    { label: 'Lapor', href: '#lapor' },
    { label: 'Tentang', href: '#about' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo - Kiri */}
          <Link href="/" className="text-2xl font-bold text-white tracking-tight hover:text-blue-400 transition-colors">
            Lapor Aman
          </Link>

          {/* Desktop: Semua menu dan auth di kanan */}
          <div className="hidden md:flex items-center gap-8">
            {/* Nav Links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white font-medium transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Section */}
            {user ? (
              <>
                <span className="text-sm text-slate-300">
                  Halo, <span className="font-semibold text-white">{user.nama}</span>
                </span>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
                <NotificationBell />
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>

          {/* Hamburger - Mobile */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={closeMenu}
      >
        <div
          className={`fixed top-0 right-0 h-full w-72 bg-gray-900 border-l border-white/10 transform transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full p-6">
            {/* Header Mobile: Close & NotificationBell di pojok kanan atas */}
            <div className="flex justify-between items-center mb-8">
              <button
                className="text-white p-2 hover:bg-white/10 rounded-lg transition"
                onClick={closeMenu}
              >
                <X size={32} />
              </button>
              {user && <NotificationBell />} {/* Hanya tampil jika user login */}
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-6 text-lg font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/90 hover:text-blue-400 transition-colors py-3 border-b border-white/5"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Auth Section - Bawah */}
            <div className="mt-auto pt-10 border-t border-white/10">
              {user ? (
                <div className="flex flex-col gap-4">
                  <span className="text-white font-medium">
                    Halo, {user.nama}
                  </span>
                  <button
                    onClick={() => {
                      logout()
                      closeMenu()
                    }}
                    className="px-6 py-3 text-center bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <Link
                    href="/login"
                    className="px-6 py-3 text-center border border-white/30 rounded-lg hover:bg-white/10 transition text-white"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="px-6 py-3 text-center bg-blue-600 rounded-lg hover:bg-blue-700 transition text-white"
                    onClick={closeMenu}
                  >
                    Daftar
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
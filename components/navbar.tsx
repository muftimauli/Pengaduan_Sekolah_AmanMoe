'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '@/lib/auth-context'
import NotificationBell from '@/components/notification-bell'
import {
  Menu,
  X,
  User,
  Settings,
  FileText,
  LogOut,
  BarChart3
} from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Floating Navbar */}
        <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-6 rounded-2xl bg-green-900 shadow-xl border border-green-800">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/smkm4-new-revisi.png"
              alt="AmanMoe"
              width={48}
              height={48}
              className="rounded-xl"
            />
            <div className="leading-tight">
              <p className="text-xl md:text-2xl font-bold text-white">
                AmanMoe
              </p>
              <p className="text-xs text-green-200">
                Layanan Aduan SMK Mupatyo
              </p>
            </div>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">

            {/* Menu */}
            <button
              onClick={() => scrollTo('report-form-section')}
              className="text-white hover:text-green-300 transition font-medium"
            >
              Lapor
            </button>

            <button
              onClick={() => scrollTo('statistik-section')}
              className="text-white hover:text-green-300 transition font-medium flex items-center gap-1"
            >
              <BarChart3 className="w-4 h-4" />
              Statistik
            </button>

            <button
              onClick={() => scrollTo('about-section')}
              className="text-white hover:text-green-300 transition font-medium"
            >
              Tentang
            </button>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-4 relative">
                <NotificationBell />

                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-green-800 hover:bg-green-700 rounded-lg text-white transition"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">Halo, {user.nama}</span>
                </button>

                {/* Modal Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 top-14 w-60 bg-white rounded-xl shadow-xl overflow-hidden text-gray-800">
                    
                    <Link
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                    >
                      <Settings className="w-4 h-4" />
                      Profil & Pengaturan
                    </Link>

                    <Link
                      href="/laporan"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100"
                    >
                      <FileText className="w-4 h-4" />
                      Laporan Saya
                    </Link>

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-white border border-white/30 rounded-lg hover:bg-white/10 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-black/50 transition ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-full w-72 bg-green-900 p-6 transform transition ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full text-white">

            {/* Top */}
            <div className="flex justify-between mb-8">
              <span className="font-bold">Menu</span>
              <X onClick={() => setIsOpen(false)} />
            </div>

            {/* Menu */}
            <div className="flex flex-col gap-5">
              <button onClick={() => scrollTo('report-form-section')}>
                Lapor
              </button>
              <button onClick={() => scrollTo('statistik-section')}>
                Statistik
              </button>
              <button onClick={() => scrollTo('about-section')}>
                Tentang
              </button>
            </div>

            {/* Bottom */}
            <div className="mt-auto pt-6 border-t border-white/20">
              {user ? (
                <div className="flex flex-col gap-4">
                  <span>Halo, {user.nama}</span>

                  <Link href="/profile">Profil</Link>
                  <Link href="/laporan">Laporan Saya</Link>

                  <button
                    onClick={logout}
                    className="bg-red-600 py-2 rounded"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <Link href="/login" className="bg-white text-green-900 py-2 rounded text-center">
                    Login
                  </Link>
                  <Link href="/register" className="bg-green-600 py-2 rounded text-center">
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
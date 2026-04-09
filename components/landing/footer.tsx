'use client';

import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Globe
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-900 via-green-800 to-green-950 text-white relative overflow-hidden">

      {/* glow background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-400 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-500 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* BRAND */}
          <div>
            <h3 className="text-2xl font-bold mb-3">AmanMoe</h3>
            <p className="text-green-100 text-sm leading-relaxed">
              Wadah resmi pelaporan siswa SMK Muhammadiyah 4 Yogyakarta untuk menciptakan lingkungan sekolah yang aman, nyaman, dan profesional.
            </p>
          </div>

          {/* NAVIGASI */}
          <div>
            <h4 className="font-bold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-green-100">
              <li><a href="#" className="hover:text-white transition">Beranda</a></li>
              <li><a href="#report-form-section" className="hover:text-white transition">Buat Laporan</a></li>
              <li><a href="#about-section" className="hover:text-white transition">Tentang AmanMoe</a></li>
              <li><a href="/login" className="hover:text-white transition">Login</a></li>
            </ul>
          </div>

          {/* KONTAK */}
          <div>
            <h4 className="font-bold mb-4">Kontak Sekolah</h4>
            <ul className="space-y-3 text-sm text-green-100">

              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1" />
                <a href="tel:0274384992" className="hover:text-white transition">
                  (0274) 384992
                </a>
              </li>

              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1" />
                <a href="mailto:smkmuh4yk@gmail.com" className="hover:text-white transition">
                  smkmuh4yk@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>
                  Jl. Suryodiningratan No.862, Yogyakarta
                </span>
              </li>

              <li className="text-xs text-green-200 mt-2">
                Buka · Tutup pukul 15.30
              </li>

            </ul>
          </div>

          {/* SOSIAL MEDIA */}
          <div>
            <h4 className="font-bold mb-4">Media Sosial</h4>

            <div className="flex gap-3 mb-4">
              <a
                href="https://www.facebook.com/SMKMUPATYO#"
                target="_blank"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="https://www.instagram.com/smkmupatyo/"
                target="_blank"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://www.youtube.com/channel/UCLORXm10gGxUBZa5THSSi0w"
                target="_blank"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
              >
                <Youtube className="w-5 h-5" />
              </a>

              <a
                href="https://smkmuh4-yog.sch.id/"
                target="_blank"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>

            <p className="text-sm text-green-200">
              SMK Muhammadiyah 4 Yogyakarta
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-green-200">
          <p>© 2026 AmanMoe • SMK Muhammadiyah 4 Yogyakarta</p>

          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition">Privasi</a>
            <a href="#" className="hover:text-white transition">Ketentuan</a>
            <a href="#" className="hover:text-white transition">Akses</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
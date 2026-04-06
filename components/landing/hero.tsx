'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToReportForm = () => {
    const element = document.getElementById('report-form-section');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about-section');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full h-screen min-h-[800px] overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-bg.webp.jpg')", // Ganti dengan nama file gambar yang kamu download
            filter: "brightness(0.65) contrast(1.15) saturate(1.1)", // Agar teks lebih kontras & tidak terlalu gelap
          }}
        />
        {/* Overlay gelap supaya teks lebih mudah dibaca */}
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-blue-950/60 to-transparent" />
      </div>

      {/* Konten utama dengan efek glassmorphism */}
      <div className="relative z-10 text-center px-6 sm:px-12 lg:px-20 max-w-5xl w-full">
        <div className="glass-panel space-y-10 p-10 md:p-16 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/10 shadow-2xl shadow-indigo-950/70">
          {/* Badge */}
          <div className="inline-block px-7 py-3 bg-white/10 backdrop-blur-xl border border-cyan-500/30 rounded-full hover:scale-105 hover:shadow-cyan-500/40 transition-all duration-300">
            <p className="text-base font-semibold text-cyan-100">
              Sistem Pelaporan Keamanan Masyarakat
            </p>
          </div>

          {/* Judul utama */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-2xl animate-fade-up">
              Lapor Aman
            </h1>
            <p className="text-2xl sm:text-3xl text-cyan-200 font-light animate-fade-up delay-200">
              Pengaduan Keamanan & Ketertiban Masyarakat
            </p>
          </div>

          {/* Deskripsi */}
          <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed animate-fade-up delay-300">
            Platform resmi untuk melaporkan insiden keamanan dan gangguan ketertiban dengan aman, cepat, dan terpercaya.
          </p>

          {/* Tombol CTA */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-12">
            {/* Tombol utama */}
            <Button
              onClick={scrollToReportForm}
              size="xl"
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-lg px-12 py-7 rounded-xl shadow-xl hover:shadow-cyan-700/50 transition-all duration-300 transform hover:scale-105"
            >
              Laporkan Sekarang
            </Button>

            {/* Tombol Tentang - efek kaca */}
            <Button
              onClick={scrollToAbout}
              variant="outline"
              size="xl"
              className="glass-button border-2 border-cyan-400/70 text-cyan-100 hover:bg-white/10 hover:border-cyan-300 font-bold text-lg px-12 py-7 rounded-xl transition-all duration-300 hover:scale-105 backdrop-blur-lg shadow-lg hover:shadow-cyan-500/30"
            >
              Tentang Lapor Aman
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-fade-up delay-500">
        <button
          onClick={scrollToReportForm}
          className="flex flex-col items-center gap-4 text-cyan-300 hover:text-white transition-all duration-300 hover:scale-110"
        >
          <span className="text-base font-medium tracking-wider">SCROLL UNTUK MULAI</span>
          <ChevronDown className="w-10 h-10 animate-bounce" />
        </button>
      </div>

      {/* Animasi dan style glass */}
      <style jsx global>{`
        .glass-panel {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.45);
        }

        .glass-button {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fade-up 1.3s ease-out forwards; }
      `}</style>
    </div>
  );
}
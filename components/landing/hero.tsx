'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, School, FileText, Info } from 'lucide-react';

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
    <div className="relative w-full min-h-screen overflow-hidden flex items-center py-16 lg:py-0">
      
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-bg.web.jpeg')",
            filter: "brightness(0.75) contrast(1.05)",
          }}
        />

        {/* Gradient kiri → kanan + efek bulat kanan */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-green-800/60 to-transparent" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* LEFT */}
        <div className="max-w-xl animate-fade-up">
          <div className="space-y-5 sm:space-y-6 bg-white/10 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/20 shadow-xl">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-green-300/30 rounded-full text-green-100 text-xs sm:text-sm">
              <School className="w-4 h-4" />
              Sistem Resmi Sekolah
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Suarakan Masalahmu,
              <br className="hidden sm:block" /> jaga sekolahmu.
            </h1>

            {/* Subheading */}
            <p className="text-green-100 text-sm sm:text-base md:text-lg leading-relaxed">
              Wadah Resmi untuk melaporkan kerusakan fasilitas, kebersihan, hingga gangguan ketertiban di SMK Muhammadiyah 4 Yogyakarta. cepat, anonim, dan tuntas.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              
              <Button
                onClick={scrollToReportForm}
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-5 text-sm sm:text-base font-semibold rounded-xl shadow-lg hover:scale-105 transition"
              >
                <FileText className="mr-2 w-5 h-5" />
                Buat Laporan
              </Button>

              <Button
                onClick={scrollToAbout}
                variant="outline"
                className="w-full sm:w-auto border-white/60 bg-white/20 text-white hover:bg-white/30 px-6 py-5 text-sm sm:text-base font-semibold rounded-xl backdrop-blur-lg hover:scale-105 transition shadow-md"
              >
                <Info className="mr-2 w-5 h-5" />
                Tentang Amanmoe
              </Button>

            </div>
          </div>
        </div>

        {/* RIGHT kosong */}
        <div className="hidden lg:block" />
      </div>

      {/* Scroll */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 animate-fade-up delay-300">
        <button
          onClick={scrollToReportForm}
          className="flex flex-col items-center gap-2 text-green-200 hover:text-white transition hover:scale-110"
        >
          <span className="text-xs sm:text-sm tracking-wide">Mulai</span>
          <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 animate-bounce" />
        </button>
      </div>

      {/* Animation */}
      <style jsx global>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fade-up 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
'use client';

import React from 'react';
import { Shield, Users, CheckCircle, Lock, School, Sparkles } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Aman & Terpercaya',
      description: 'Data laporan siswa dilindungi dengan sistem keamanan yang terpercaya dan profesional.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Respon Cepat',
      description: 'Guru dan pihak sekolah siap menindaklanjuti laporan dengan cepat dan tepat.',
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Tindak Lanjut Nyata',
      description: 'Setiap laporan diproses secara serius hingga mendapatkan solusi nyata.',
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Privasi Terjaga',
      description: 'Identitas siswa dapat dirahasiakan untuk menjaga keamanan dan kenyamanan.',
    },
  ];

  return (
    <section
      id="about-section"
      className="py-20 sm:py-28 bg-gradient-to-br from-green-50 via-white to-green-100 relative overflow-hidden"
    >
      {/* background dekoratif */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-300 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-400 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm mb-4">
            <School className="w-4 h-4" />
            Tentang AmanMoe
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-4">
            Sistem Pelaporan Siswa Modern
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            AmanMoe adalah wadah resmi bagi siswa untuk menyampaikan masalah sekolah secara aman,
            cepat, dan profesional demi menciptakan lingkungan belajar yang lebih baik.
          </p>
        </div>

        {/* VISI MISI */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">

          <div className="p-8 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Misi Kami
            </h3>
            <p className="text-green-100 leading-relaxed text-sm">
              Menyediakan platform pelaporan siswa yang mudah digunakan, aman, dan responsif
              untuk membantu menyelesaikan berbagai masalah sekolah secara cepat dan tepat.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Visi Kami
            </h3>
            <p className="text-green-100 leading-relaxed text-sm">
              Mewujudkan lingkungan sekolah yang aman, nyaman, dan transparan melalui komunikasi
              aktif antara siswa dan pihak sekolah.
            </p>
          </div>

        </div>

        {/* FITUR */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-green-900 mb-8 text-center">
            Keunggulan AmanMoe
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group flex gap-4 p-6 rounded-2xl bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-100 text-green-600 group-hover:scale-110 transition">
                  {feature.icon}
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INFO SEKOLAH */}
        <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-green-700 to-emerald-600 text-white shadow-2xl">
          <h3 className="text-2xl font-bold mb-4">
            Dikelola oleh
          </h3>

          <p className="text-green-100 mb-2">
            Sistem ini merupakan layanan resmi dari
          </p>

          <p className="text-xl font-bold mb-3">
            SMK Muhammadiyah 4 Yogyakarta
          </p>

          <p className="text-green-100 text-sm max-w-2xl mx-auto">
            Berkomitmen menciptakan lingkungan sekolah yang aman, nyaman, dan responsif
            terhadap setiap permasalahan siswa melalui sistem pelaporan digital modern.
          </p>
        </div>

      </div>
    </section>
  );
}
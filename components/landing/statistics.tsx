'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle, Clock, FileText, TrendingUp } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface StatItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: number;
}

export default function Statistics() {
  const [stats, setStats] = useState<StatItem[]>([
    { id: '1', icon: <FileText className="w-7 h-7" />, label: 'Total Laporan', value: 0 },
    { id: '2', icon: <Clock className="w-7 h-7" />, label: 'Diproses', value: 0 },
    { id: '3', icon: <CheckCircle className="w-7 h-7" />, label: 'Selesai', value: 0 },
  ]);

  useEffect(() => {
    const loadStats = async () => {
      const snapshot = await getDocs(collection(db, 'pengaduan'));
      const reports = snapshot.docs.map(doc => doc.data());

      const total = reports.length;
      const proses = reports.filter(r => r.status === 'diproses').length;
      const selesai = reports.filter(r => r.status === 'selesai').length;

      setStats([
        { id: '1', icon: <FileText className="w-7 h-7" />, label: 'Total Laporan', value: total },
        { id: '2', icon: <Clock className="w-7 h-7" />, label: 'Diproses', value: proses },
        { id: '3', icon: <CheckCircle className="w-7 h-7" />, label: 'Selesai', value: selesai },
      ]);
    };

    loadStats();
  }, []);

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-green-900 via-green-800 to-green-950 text-white relative overflow-hidden">

      {/* background glow */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-400 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-500 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Statistik Laporan Sekolah
          </h2>
          <p className="mt-3 text-green-200 max-w-2xl mx-auto">
            Data real-time laporan siswa di lingkungan sekolah
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map(stat => (
            <div
              key={stat.id}
              className="group relative p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/20 text-white mb-4 group-hover:scale-110 transition">
                {stat.icon}
              </div>

              {/* number */}
              <div className="text-3xl font-bold">
                {stat.value.toLocaleString('id-ID')}
              </div>

              {/* label */}
              <p className="text-green-100 mt-1">{stat.label}</p>

              {/* glow hover */}
              <div className="absolute inset-0 rounded-2xl border border-green-300/40 opacity-0 group-hover:opacity-100 transition pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Info tambahan */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* waktu respons */}
          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-3 text-green-200">
              <Clock className="w-5 h-5" />
              <h3 className="font-semibold text-lg text-white">Waktu Respons</h3>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Rata-rata respon laporan siswa adalah <span className="font-semibold text-white">4 jam</span> untuk kasus mendesak dan <span className="font-semibold text-white">24 jam</span> untuk laporan umum.
            </p>
          </div>

          {/* tingkat penyelesaian */}
          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center gap-3 mb-3 text-green-200">
              <TrendingUp className="w-5 h-5" />
              <h3 className="font-semibold text-lg text-white">Tingkat Penyelesaian</h3>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Sebanyak <span className="font-semibold text-white">89%</span> laporan telah diselesaikan dengan tindak lanjut nyata oleh pihak sekolah.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
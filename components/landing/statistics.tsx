'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle, Clock, FileText } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';


interface StatItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: number;
  targetValue: number;
}

export default function Statistics() {
  const [stats, setStats] = useState<StatItem[]>([
    { id: '1', icon: <FileText className="w-8 h-8" />, label: 'Total Laporan', value: 0, targetValue: 2847 },
    { id: '2', icon: <Clock className="w-8 h-8" />, label: 'Dalam Proses', value: 0, targetValue: 156 },
    { id: '3', icon: <CheckCircle className="w-8 h-8" />, label: 'Selesai', value: 0, targetValue: 2534 },
  ]);

useEffect(() => {
  const loadStats = async () => {
    const snapshot = await getDocs(collection(db, 'pengaduan'));

    const reports = snapshot.docs.map(doc => doc.data());

    const total = reports.length;
    const proses = reports.filter(r => r.status === 'diproses').length;
    const selesai = reports.filter(r => r.status === 'selesai').length;

    setStats([
      {
        id: '1',
        icon: <FileText className="w-8 h-8" />,
        label: 'Total Laporan',
        value: total,
        targetValue: total
      },
      {
        id: '2',
        icon: <Clock className="w-8 h-8" />,
        label: 'Dalam Proses',
        value: proses,
        targetValue: proses
      },
      {
        id: '3',
        icon: <CheckCircle className="w-8 h-8" />,
        label: 'Selesai',
        value: selesai,
        targetValue: selesai
      },
    ]);
  };

  loadStats();
}, []);


  return (
    <section className="py-16 sm:py-24 bg-secondary text-secondary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Statistik Lapor Aman</h2>
          <p className="text-lg opacity-90">
            Data real-time dari sistem pelaporan keamanan masyarakat
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map(stat => (
            <div
              key={stat.id}
              className="flex flex-col items-center justify-center text-center p-8 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-colors"
            >
              <div className="mb-4 text-white/80">{stat.icon}</div>
              <div className="text-5xl font-bold mb-2">
                {stat.value.toLocaleString('id-ID')}
              </div>
              <p className="text-lg font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/20 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-3">Waktu Respons</h3>
            <p className="opacity-90">
              Rata-rata waktu respons tim kami adalah <span className="font-bold">4 jam</span> untuk laporan kritis dan <span className="font-bold">24 jam</span> untuk laporan reguler.
            </p>
          </div>
          <div className="bg-white/5 border border-white/20 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-3">Tingkat Penyelesaian</h3>
            <p className="opacity-90">
              Kami telah menyelesaikan <span className="font-bold">89%</span> dari semua laporan yang masuk dengan tindak lanjut nyata dan berkelanjutan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

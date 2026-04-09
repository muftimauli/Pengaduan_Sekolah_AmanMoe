'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { getAllReports } from '@/lib/firestore-service';
import { Report } from '@/lib/types';
import { Card } from '@/components/ui/card';
import {
  FileText,
  AlertCircle,
  CheckCircle2,
  Clock,
  School,
} from 'lucide-react';

export default function DashboardHome() {
  const { user } = useAuth();

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    menunggu: 0,
    diproses: 0,
    selesai: 0,
    palsu: 0,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAllReports();

        setReports(data);

        setStats({
          total: data.length,
          menunggu: data.filter(r => r.status === 'menunggu').length,
          diproses: data.filter(r => r.status === 'diproses').length,
          selesai: data.filter(r => r.status === 'selesai').length,
          palsu: data.filter(r => r.status === 'palsu').length,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const latestReports = [...reports]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 15);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Memuat dashboard...
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-80px)] overflow-hidden flex flex-col bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4 gap-4">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-4 shadow">
        <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <School className="w-5 h-5" />
          Dashboard AmanMoe
        </h1>
        <p className="text-green-100 text-sm mt-1">
          Halo, <b>{user?.nama}</b> — Kelola laporan siswa dengan mudah & cepat
        </p>
      </div>

      {/* STATISTIK (diperkecil biar muat 1 layar) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">

        <Card className="p-3 bg-white border shadow-sm">
          <p className="text-xs text-gray-500">Total</p>
          <p className="text-xl font-bold text-gray-800">{stats.total}</p>
        </Card>

        <Card className="p-3 bg-yellow-400 text-white">
          <p className="text-xs">Menunggu</p>
          <p className="text-xl font-bold">{stats.menunggu}</p>
        </Card>

        <Card className="p-3 bg-blue-500 text-white">
          <p className="text-xs">Diproses</p>
          <p className="text-xl font-bold">{stats.diproses}</p>
        </Card>

        <Card className="p-3 bg-green-500 text-white">
          <p className="text-xs">Selesai</p>
          <p className="text-xl font-bold">{stats.selesai}</p>
        </Card>

        <Card className="p-3 bg-red-500 text-white">
          <p className="text-xs">Palsu</p>
          <p className="text-xl font-bold">{stats.palsu}</p>
        </Card>

      </div>

      {/* KONTEN BAWAH */}
      <div className="flex-1 grid md:grid-cols-3 gap-4 overflow-hidden">

        {/* LAPORAN TERBARU (SCROLL DI SINI SAJA) */}
        <Card className="md:col-span-2 p-4 bg-white border shadow-sm flex flex-col overflow-hidden">
          <h2 className="text-sm font-semibold mb-3 text-gray-700">
            Laporan Terbaru
          </h2>

          {latestReports.length === 0 ? (
            <p className="text-gray-500 text-sm">Belum ada laporan</p>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {latestReports.map((report) => (
                <div
                  key={report.id}
                  className="flex justify-between items-center p-3 rounded-lg border hover:shadow-sm transition cursor-pointer"
                >
                  <div className="text-sm">
                    <p className="font-semibold text-gray-800 line-clamp-1">
                      {report.judul}
                    </p>
                    <p className="text-xs text-gray-500">
                      📍 {report.lokasi}
                    </p>
                  </div>

                  <span
                    className={`px-2 py-1 rounded text-xs font-medium
                    ${
                      report.status === 'menunggu'
                        ? 'bg-yellow-100 text-yellow-700'
                        : report.status === 'diproses'
                        ? 'bg-blue-100 text-blue-700'
                        : report.status === 'selesai'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* INFO PANEL */}
        <div className="flex flex-col gap-4">

          <Card className="p-4 bg-green-600 text-white">
            <h2 className="text-sm font-semibold mb-2">
              Panduan
            </h2>
            <ul className="text-xs space-y-1">
              <li>• Kelola laporan siswa</li>
              <li>• Ubah status laporan</li>
              <li>• Tindak lanjuti cepat</li>
            </ul>
          </Card>

          <Card className="p-4 bg-white border">
            <h2 className="text-sm font-semibold mb-2 text-gray-700">
              Info Sistem
            </h2>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>AmanMoe</li>
              <li>SMK Muhammadiyah 4</li>
              <li>Firebase</li>
              <li>Next.js</li>
            </ul>
          </Card>

        </div>

      </div>

    </div>
  );
}
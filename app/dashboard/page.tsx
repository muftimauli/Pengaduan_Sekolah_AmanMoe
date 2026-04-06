'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { getAllReports } from '@/lib/firestore-service';
import { Report } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { FileText, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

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
    .slice(0, 5);

  if (loading) {
    return <p className="text-white">Memuat dashboard...</p>;
  }

  return (
    <div className="text-white space-y-8">

      {/* HEADER */}

      <div>
        <h1 className="text-3xl font-bold">
          Selamat Datang, {user?.nama} 👋
        </h1>

        <p className="text-slate-400 mt-2">
          Dashboard sistem pelaporan masyarakat Lapor Aman.
        </p>
      </div>


      {/* STATISTICS */}

      <div className="grid md:grid-cols-5 gap-4">

        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">Total Laporan</p>
            <FileText className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-3xl font-bold mt-2">{stats.total}</p>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">Menunggu</p>
            <Clock className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-3xl font-bold mt-2 text-yellow-400">
            {stats.menunggu}
          </p>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">Diproses</p>
            <AlertCircle className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-3xl font-bold mt-2 text-blue-400">
            {stats.diproses}
          </p>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">Selesai</p>
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-3xl font-bold mt-2 text-green-400">
            {stats.selesai}
          </p>
        </Card>

        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">Palsu</p>
            <AlertCircle className="w-5 h-5 text-red-400" />
          </div>
          <p className="text-3xl font-bold mt-2 text-red-400">
            {stats.palsu}
          </p>
        </Card>

      </div>


      {/* LAPORAN TERBARU */}

      <Card className="bg-slate-800 border-slate-700 p-6">
        <h2 className="text-xl font-semibold mb-4">
          Laporan Terbaru
        </h2>

        {latestReports.length === 0 ? (
          <p className="text-slate-400">Belum ada laporan</p>
        ) : (
          <div className="space-y-4">

            {latestReports.map((report) => (
              <div
                key={report.id}
                className="flex justify-between items-center border-b border-slate-700 pb-3"
              >

                <div>
                  <p className="font-semibold">{report.judul}</p>
                  <p className="text-sm text-slate-400">
                    {report.lokasi}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs
                  ${
                    report.status === 'menunggu'
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : report.status === 'diproses'
                      ? 'bg-blue-500/20 text-blue-400'
                      : report.status === 'selesai'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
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

      <div className="grid md:grid-cols-2 gap-6">

        <Card className="bg-slate-800 border-slate-700 p-6">
          <h2 className="text-xl font-semibold mb-3">
            Petunjuk Sistem
          </h2>

          <ul className="text-slate-300 space-y-2 text-sm">
            <li>• Lihat semua laporan di menu <b>All Reports</b></li>
            <li>• Petugas dapat memberikan tanggapan</li>
            <li>• Admin dapat mengubah status laporan</li>
            <li>• Status laporan akan terlihat oleh pelapor</li>
          </ul>
        </Card>


        <Card className="bg-slate-800 border-slate-700 p-6">
          <h2 className="text-xl font-semibold mb-3">
            Informasi Sistem
          </h2>

          <ul className="text-slate-300 space-y-2 text-sm">
            <li>Platform : Lapor Aman</li>
            <li>Backend : Firebase</li>
            <li>Storage : Cloudinary</li>
            <li>Framework : Next.js</li>
          </ul>
        </Card>

      </div>

    </div>
  );
}
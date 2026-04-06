'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { getReportsByUserId } from '@/lib/firestore-service';
import { Report } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';

export default function LaporanSayaClient() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [reports, setReports] = useState<Report[]>([]);
  const [fetching, setFetching] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    menunggu: 0,
    diproses: 0,
    selesai: 0,
    palsu: 0,
  });

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push('/login');
      return;
    }

    const loadReports = async () => {
      try {
        const data = await getReportsByUserId(user.uid);

        setReports(data);

        const statistik = {
          total: data.length,
          menunggu: data.filter(r => r.status === 'menunggu').length,
          diproses: data.filter(r => r.status === 'diproses').length,
          selesai: data.filter(r => r.status === 'selesai').length,
          palsu: data.filter(r => r.status === 'palsu').length,
        };

        setStats(statistik);

      } catch (err) {
        console.error(err);
      } finally {
        setFetching(false);
      }
    };

    loadReports();

  }, [user, loading, router]);

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Memuat dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-10">
          Dashboard Laporan
        </h1>

        {/* STATISTIK */}

        <div className="grid md:grid-cols-5 gap-4 mb-10">

          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Total Laporan</p>
            <p className="text-3xl font-bold">{stats.total}</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Menunggu</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.menunggu}</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Diproses</p>
            <p className="text-3xl font-bold text-blue-600">{stats.diproses}</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Selesai</p>
            <p className="text-3xl font-bold text-green-600">{stats.selesai}</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Palsu</p>
            <p className="text-3xl font-bold text-red-600">{stats.palsu}</p>
          </Card>

        </div>


        {/* DAFTAR LAPORAN */}

        <h2 className="text-xl font-semibold mb-6">
          Laporan Saya
        </h2>

        {reports.length === 0 ? (
          <p className="text-muted-foreground">
            Kamu belum pernah membuat laporan.
          </p>
        ) : (
          <div className="space-y-6">
            {reports.map((report) => (
              <Card
                key={report.id}
                onClick={() => router.push(`/laporan/${report.id}`)}
                className="p-6 space-y-3 cursor-pointer hover:shadow-lg transition"
              >

                <div className="flex justify-between">

                  <h2 className="text-xl font-semibold">
                    {report.judul}
                  </h2>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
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

                <p className="text-muted-foreground">
                  {report.isi}
                </p>

                <p className="text-sm">
                  📍 {report.lokasi}
                </p>

                {report.foto && (
                  <img
                    src={report.foto}
                    alt="foto laporan"
                    className="rounded-lg max-h-72 object-cover"
                  />
                )}

                <p className="text-xs text-muted-foreground">
                  Dibuat: {new Date(report.createdAt).toLocaleString()}
                </p>

              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
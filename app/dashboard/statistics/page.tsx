'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

import {
  getReportStatistics,
  getReportsTimeSeries,
} from '@/lib/firestore-service';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Download } from 'lucide-react';

export default function StatisticsPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [stats, setStats] = useState<any>(null);
  const [timeSeries, setTimeSeries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/dashboard/all-reports');
      return;
    }

    const load = async () => {
      try {
        const s = await getReportStatistics();
        const ts = await getReportsTimeSeries();

        setStats(s);
        setTimeSeries(ts);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    if (user) load();
  }, [user]);

  // ================= EXPORT PDF =================
  const exportPDF = () => {
    if (!stats) return;

    const pdf = new jsPDF('p', 'mm', 'a4');

    // HEADER
    pdf.setFontSize(16);
    pdf.text('LAPORAN STATISTIK PENGADUAN', 105, 15, { align: 'center' });

    pdf.setFontSize(10);
    pdf.text('Sistem Pelaporan - Lapor Aman', 105, 22, { align: 'center' });

    pdf.setFontSize(9);
    pdf.text(`Tanggal: ${new Date().toLocaleDateString()}`, 14, 30);

    // RINGKASAN
    autoTable(pdf, {
      startY: 35,
      head: [['Keterangan', 'Jumlah']],
      body: [
        ['Total Laporan', stats.total],
        ['Menunggu', stats.menunggu],
        ['Diproses', stats.diproses],
        ['Selesai', stats.selesai],
        ['Palsu', stats.palsu],
      ],
    });

    // KATEGORI
    autoTable(pdf, {
      startY: (pdf as any).lastAutoTable.finalY + 10,
      head: [['Kategori', 'Jumlah']],
      body: Object.entries(stats.byCategory).map(([k, v]) => [k, v]),
    });

    // TREND
    autoTable(pdf, {
      startY: (pdf as any).lastAutoTable.finalY + 10,
      head: [['Bulan', 'Jumlah']],
      body: timeSeries.map((item) => [item.month, item.total]),
    });

    // FOOTER
    const pageHeight = pdf.internal.pageSize.height;

    pdf.setFontSize(9);
    pdf.text(
      'Dokumen ini dihasilkan otomatis oleh sistem.',
      14,
      pageHeight - 10
    );

    pdf.text('© Lapor Aman System', 150, pageHeight - 10);

    pdf.save('laporan-statistik.pdf');
  };

  // ================= LOADING =================
  if (loading) {
    return <p className="text-white">Memuat data...</p>;
  }

  if (!stats) {
    return <p className="text-white">Gagal mengambil data</p>;
  }

  // ================= DATA =================

  const statusData = [
    { name: 'Menunggu', value: stats.menunggu, color: '#facc15' },
    { name: 'Diproses', value: stats.diproses, color: '#3b82f6' },
    { name: 'Selesai', value: stats.selesai, color: '#22c55e' },
    { name: 'Palsu', value: stats.palsu, color: '#ef4444' },
  ];

  const categoryData = Object.entries(stats.byCategory).map(([k, v]) => ({
    name: k,
    total: v,
  }));

  // ================= UI =================

  return (
    <div className="space-y-6 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Statistik</h1>
          <p className="text-slate-400">
            Analisis laporan sistem secara real-time
          </p>
        </div>

        <Button onClick={exportPDF} className="bg-blue-600">
          <Download className="w-4 h-4 mr-2" />
          Export PDF
        </Button>
      </div>

      {/* CARD */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Total" value={stats.total} />
        <StatCard label="Menunggu" value={stats.menunggu} />
        <StatCard label="Diproses" value={stats.diproses} />
        <StatCard label="Selesai" value={stats.selesai} />
        <StatCard label="Palsu" value={stats.palsu} />
      </div>

      {/* CHART */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* PIE */}
        <Card className="p-6 bg-slate-800">
          <h3 className="mb-4 font-semibold">Status Laporan</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusData} dataKey="value" label>
                {statusData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* BAR */}
        <Card className="p-6 bg-slate-800">
          <h3 className="mb-4 font-semibold">Kategori</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid stroke="#444" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

      </div>

      {/* LINE */}
      <Card className="p-6 bg-slate-800">
        <h3 className="mb-4 font-semibold">Trend Laporan (Bulanan)</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={timeSeries}>
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#22c55e" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

    </div>
  );
}


// ================= COMPONENT =================

function StatCard({ label, value }: any) {
  return (
    <Card className="bg-slate-800 p-4 text-center">
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </Card>
  );
}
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

    pdf.setFontSize(16);
    pdf.text('STATISTIK LAPORAN SEKOLAH', 105, 15, { align: 'center' });

    pdf.setFontSize(10);
    pdf.text('Sistem AmanMoe', 105, 22, { align: 'center' });

    autoTable(pdf, {
      startY: 30,
      head: [['Kategori', 'Jumlah']],
      body: [
        ['Total', stats.total],
        ['Menunggu', stats.menunggu],
        ['Diproses', stats.diproses],
        ['Selesai', stats.selesai],
        ['Palsu', stats.palsu],
      ],
    });

    pdf.save('statistik-laporan.pdf');
  };

  if (loading) {
    return <p className="text-gray-600">Memuat data...</p>;
  }

  if (!stats) {
    return <p className="text-red-500">Gagal mengambil data</p>;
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

  const successRate =
    stats.total > 0
      ? Math.round((stats.selesai / stats.total) * 100)
      : 0;

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 rounded-2xl text-white flex justify-between items-center shadow-lg">
        <div>
          <h1 className="text-3xl font-bold">
            Dashboard Statistik
          </h1>
          <p className="opacity-90">
            Analisis laporan sekolah secara real-time
          </p>
        </div>

        <Button onClick={exportPDF} className="bg-white text-green-600 hover:bg-gray-100">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Total" value={stats.total} color="bg-gray-100" />
        <StatCard label="Menunggu" value={stats.menunggu} color="bg-yellow-100 text-yellow-700" />
        <StatCard label="Diproses" value={stats.diproses} color="bg-blue-100 text-blue-700" />
        <StatCard label="Selesai" value={stats.selesai} color="bg-green-100 text-green-700" />
        <StatCard label="Palsu" value={stats.palsu} color="bg-red-100 text-red-700" />
      </div>

      {/* INSIGHT */}
      <Card className="p-6 bg-white border shadow-sm">
        <h3 className="font-semibold mb-2 text-gray-700">
          Insight Sistem
        </h3>
        <p className="text-gray-600">
          Tingkat penyelesaian laporan saat ini mencapai{' '}
          <span className="font-bold text-green-600">
            {successRate}%
          </span>
        </p>
      </Card>

      {/* CHART */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* PIE */}
        <Card className="p-6 bg-white border shadow-sm">
          <h3 className="mb-4 font-semibold text-gray-700">
            Status Laporan
          </h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={statusData} dataKey="value">
                {statusData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* BAR */}
        <Card className="p-6 bg-white border shadow-sm">
          <h3 className="mb-4 font-semibold text-gray-700">
            Berdasarkan Kategori
          </h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData}>
              <CartesianGrid stroke="#e5e7eb" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#22c55e" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

      </div>

      {/* LINE */}
      <Card className="p-6 bg-white border shadow-sm">
        <h3 className="mb-4 font-semibold text-gray-700">
          Trend Laporan Bulanan
        </h3>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={timeSeries}>
            <CartesianGrid stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#16a34a"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

    </div>
  );
}

// ================= COMPONENT =================

function StatCard({ label, value, color }: any) {
  return (
    <Card className={`p-4 text-center rounded-xl shadow-sm ${color}`}>
      <p className="text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </Card>
  );
}
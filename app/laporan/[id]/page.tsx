'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  getReportById,
  getResponsesByReportId
} from '@/lib/firestore-service';
import { Report } from '@/lib/types';
import { Card } from '@/components/ui/card';

export default function DetailLaporan() {
  const params = useParams();
  const reportId = params?.id as string;

  const [report, setReport] = useState<Report | null>(null);
  const [responses, setResponses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!reportId) return;

    const load = async () => {
      try {
        const r = await getReportById(reportId);
        setReport(r);

        const res = await getResponsesByReportId(reportId);
        setResponses(res);

      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [reportId]);

  if (loading) {
    return <p className="p-10">Memuat laporan...</p>;
  }

  if (!report) {
    return <p className="p-10">Laporan tidak ditemukan</p>;
  }

  return (
    <div className="max-w-3xl mx-auto py-12 space-y-6">

      {/* DETAIL LAPORAN */}
      <Card className="p-6 space-y-3">
        <h1 className="text-2xl font-bold">{report.judul}</h1>

        <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
          Status: {report.status}
        </span>

        {/* ✅ FIX DI SINI */}
        <p>{report.isi}</p>

        <p className="text-sm">📍 {report.lokasi}</p>

        {report.foto && (
          <img
            src={report.foto}
            className="mt-4 rounded-lg max-h-96 object-cover"
          />
        )}

        {/* 🔥 INFO EDIT */}
        {report.editedByUser && (
          <p className="text-yellow-600 text-sm">
            ⚠️ Laporan telah diedit oleh siswa
          </p>
        )}

        <p className="text-xs text-gray-500">
          Dibuat: {new Date(report.createdAt).toLocaleString()}
        </p>
      </Card>

      {/* TANGGAPAN */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 text-blue-600">
          🧑‍✈️ Tanggapan Petugas
        </h2>

        {responses.length === 0 ? (
          <p className="text-gray-500">
            Belum ada tanggapan dari petugas
          </p>
        ) : (
          <div className="space-y-4">
            {responses.map((res) => (
              <div
                key={res.id}
                className="bg-blue-50 p-4 rounded-lg"
              >
                <p>{res.tanggapan}</p>

                <p className="text-xs text-gray-500 mt-2">
                  {new Date(res.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>

    </div>
  );
}
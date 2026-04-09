'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import {
  getAllReports,
  updateReportStatus,
  createResponse,
  getResponsesByReportId,
  deleteReport,
  createNotification,
} from '@/lib/firestore-service';
import { Report, ReportResponse } from '@/lib/types';
import { ReportCard } from '@/components/report-card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X, Search } from 'lucide-react';

export default function AllReportsPage() {
  const { user } = useAuth();

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [photoFilter, setPhotoFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [responses, setResponses] = useState<ReportResponse[]>([]);
  const [responseText, setResponseText] = useState('');

  useEffect(() => {
    const load = async () => {
      const data = await getAllReports();
      setReports(data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
      setLoading(false);
    };
    load();
  }, []);

  // 🔥 FILTER COMBINE
  const filteredReports = reports
    .filter((r) => (statusFilter === 'all' ? true : r.status === statusFilter))
    .filter((r) =>
      r.judul.toLowerCase().includes(search.toLowerCase())
    )
    .filter((r) => {
      if (photoFilter === 'with') return !!r.foto;
      if (photoFilter === 'without') return !r.foto;
      return true;
    });

  const openDetail = async (report: Report) => {
    setSelectedReport(report);
    const res = await getResponsesByReportId(report.id);
    setResponses(res);
  };

  const handleStatusChange = async (status: string) => {
    if (!selectedReport) return;
    await updateReportStatus(selectedReport.id, status);
    setSelectedReport({ ...selectedReport, status: status as any });
  };

  const handleResponse = async () => {
    if (!selectedReport || !user || !responseText.trim()) return;

    await createResponse(selectedReport.id, user.uid, responseText);

    await createNotification(
      selectedReport.userId,
      'Laporan Dibalas',
      `Petugas membalas laporan: ${selectedReport.judul}`,
      selectedReport.id
    );

    setResponseText('');
    const res = await getResponsesByReportId(selectedReport.id);
    setResponses(res);
  };

  const handleDelete = async () => {
    if (!selectedReport) return;
    await deleteReport(selectedReport.id);
    setReports(reports.filter((r) => r.id !== selectedReport.id));
    setSelectedReport(null);
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4 md:p-6 rounded-2xl min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-2xl text-white shadow-lg">
        <h1 className="text-3xl font-bold">Manajemen Laporan</h1>
        <p className="opacity-90 mt-1">
          Kelola semua laporan siswa secara cepat dan efisien
        </p>
      </div>

      {/* FILTER + SEARCH */}
      <div className="flex flex-col md:flex-row items-center gap-3 bg-white/80 backdrop-blur-md p-4 rounded-xl border border-green-100 shadow-sm">

        {/* SEARCH */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-3 w-4 h-4 text-green-600" />
          <input
            placeholder="Cari laporan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
          />
        </div>

        {/* STATUS */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-44 border-green-200">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="menunggu">Menunggu</SelectItem>
            <SelectItem value="diproses">Diproses</SelectItem>
            <SelectItem value="selesai">Selesai</SelectItem>
            <SelectItem value="palsu">Palsu</SelectItem>
          </SelectContent>
        </Select>

        {/* FOTO FILTER */}
        <Select value={photoFilter} onValueChange={setPhotoFilter}>
          <SelectTrigger className="w-full md:w-44 border-green-200">
            <SelectValue placeholder="Foto" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="with">Ada Foto</SelectItem>
            <SelectItem value="without">Tanpa Foto</SelectItem>
          </SelectContent>
        </Select>

      </div>

      {/* LIST */}
      {loading ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              onClick={() => openDetail(report)}
              className="cursor-pointer transition hover:scale-[1.02]"
            >
              <ReportCard report={report} />
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
{selectedReport && (
  <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center p-4">

    <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-green-100 relative">

      {/* HEADER STICKY */}
      <div className="sticky top-0 z-10 bg-white border-b p-4 flex justify-between items-center rounded-t-2xl">
        <h2 className="text-xl font-bold text-gray-800">
          Detail Laporan
        </h2>

        <button
          onClick={() => setSelectedReport(null)}
          className="text-gray-500 hover:text-red-500 text-xl font-bold"
        >
          ✕
        </button>
      </div>

      <div className="p-6 space-y-6">

        {/* JUDUL */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800">
            {selectedReport.judul}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            📍 {selectedReport.lokasi}
          </p>
        </div>

        {/* STATUS BADGE */}
        <div>
          <span className={`px-4 py-2 rounded-full text-sm font-semibold
            ${
              selectedReport.status === 'menunggu'
                ? 'bg-yellow-100 text-yellow-700'
                : selectedReport.status === 'diproses'
                ? 'bg-blue-100 text-blue-700'
                : selectedReport.status === 'selesai'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }
          `}>
            {selectedReport.status}
          </span>
        </div>

        {/* DESKRIPSI FULL */}
        <div className="bg-gray-50 p-4 rounded-xl border">
          <p className="text-gray-700 leading-relaxed">
            {selectedReport.isi || selectedReport.deskripsi}
          </p>
        </div>

        {/* FOTO */}
        {selectedReport.foto && (
          <img
            src={selectedReport.foto}
            className="rounded-xl w-full max-h-80 object-cover border"
          />
        )}

        {/* ================= STATUS CONTROL ================= */}
        <div className="bg-green-50 p-4 rounded-xl border border-green-200 space-y-4">

          <h4 className="font-semibold text-green-800">
            Ubah Status & Kirim Respon
          </h4>

          <Select
            value={selectedReport.status}
            onValueChange={(val) => {
              setSelectedReport({ ...selectedReport, status: val as any });

              // AUTO TEXT RESPONSE
              if (val === 'diproses') {
                setResponseText(
                  'Laporan Anda sedang kami proses. Tim sekolah akan segera menindaklanjuti. Terima kasih telah melapor 🙏'
                );
              } else if (val === 'selesai') {
                setResponseText(
                  'Laporan telah selesai ditindaklanjuti. Terima kasih atas kontribusi Anda menjaga lingkungan sekolah 🙌'
                );
              } else if (val === 'palsu') {
                setResponseText(
                  'Laporan dinyatakan tidak valid / tidak ditemukan bukti yang cukup.'
                );
              } else {
                setResponseText('');
              }
            }}
          >
            <SelectTrigger className="bg-white border-green-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="menunggu">Menunggu</SelectItem>
              <SelectItem value="diproses">Diproses</SelectItem>
              <SelectItem value="selesai">Selesai</SelectItem>
              <SelectItem value="palsu">Palsu</SelectItem>
            </SelectContent>
          </Select>

          {/* TEXTAREA */}
          <Textarea
            value={responseText}
            onChange={(e) => setResponseText(e.target.value)}
            placeholder="Tulis tanggapan..."
            className="bg-white border-green-300"
          />

          {/* ACTION BUTTON */}
          <Button
            onClick={async () => {
              if (!responseText.trim()) return;

              await updateReportStatus(selectedReport.id, selectedReport.status);

              await createResponse(
                selectedReport.id,
                user.uid,
                responseText
              );

              await createNotification(
                selectedReport.userId,
                'Update Laporan',
                responseText,
                selectedReport.id
              );

              setSelectedReport(null);
            }}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            Simpan & Kirim Respon
          </Button>

        </div>

        {/* ================= RIWAYAT RESPON ================= */}
        <div>
          <h4 className="font-semibold text-gray-700 mb-3">
            Riwayat Tanggapan
          </h4>

          <div className="space-y-3 max-h-40 overflow-y-auto pr-2">
            {responses.map((r) => (
              <div key={r.id} className="bg-gray-100 p-3 rounded-lg text-sm">
                {r.tanggapan}
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  </div>
)}
    </div>
  );
}
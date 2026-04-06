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
import { Card } from '@/components/ui/card';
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
import { X } from 'lucide-react';

export default function AllReportsPage() {
  const { user } = useAuth();

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');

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

  const filteredReports =
    statusFilter === 'all'
      ? reports
      : reports.filter((r) => r.status === statusFilter);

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
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-white">All Reports</h1>
        <p className="text-slate-400">Kelola semua laporan masyarakat</p>
      </div>

      {/* FILTER */}
      <Select value={statusFilter} onValueChange={setStatusFilter}>
        <SelectTrigger className="bg-slate-800 border-slate-700 text-white w-52">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-slate-800 border-slate-700">
          <SelectItem value="all">Semua</SelectItem>
          <SelectItem value="menunggu">Menunggu</SelectItem>
          <SelectItem value="diproses">Diproses</SelectItem>
          <SelectItem value="selesai">Selesai</SelectItem>
          <SelectItem value="palsu">Palsu</SelectItem>
        </SelectContent>
      </Select>

      {/* LIST GRID */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-40 bg-slate-700" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredReports.map((report) => (
            <div key={report.id} onClick={() => openDetail(report)}>
              <ReportCard report={report} />
            </div>
          ))}
        </div>
      )}

      {/* ================= MODAL DETAIL ================= */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/70 flex justify-center items-center p-6">

          <div className="bg-slate-900 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl p-6 relative">

            {/* CLOSE */}
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute top-4 right-4"
            >
              <X className="text-white" />
            </button>

            <h2 className="text-2xl font-bold text-white mb-4">
              {selectedReport.judul}
            </h2>

            <p className="text-slate-300 mb-3">{selectedReport.isi}</p>

            <p className="text-sm text-slate-400 mb-4">
              📍 {selectedReport.lokasi}
            </p>

            {selectedReport.foto && (
              <img
                src={selectedReport.foto}
                className="rounded-lg mb-4 max-h-64 object-cover w-full"
              />
            )}

            {/* STATUS */}
            <Select
              value={selectedReport.status}
              onValueChange={handleStatusChange}
            >
              <SelectTrigger className="bg-slate-800 text-white mb-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800">
                <SelectItem value="menunggu">Menunggu</SelectItem>
                <SelectItem value="diproses">Diproses</SelectItem>
                <SelectItem value="selesai">Selesai</SelectItem>
                <SelectItem value="palsu">Palsu</SelectItem>
              </SelectContent>
            </Select>

            {/* RESPONSES */}
            <div className="space-y-3 mb-4">
              {responses.map((r) => (
                <div key={r.id} className="bg-slate-800 p-3 rounded">
                  {r.tanggapan}
                </div>
              ))}
            </div>

            {/* INPUT */}
            <Textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Tulis tanggapan..."
              className="mb-3"
            />

            <Button onClick={handleResponse} className="w-full mb-3">
              Kirim Tanggapan
            </Button>

            {user?.role === 'admin' && (
              <Button
                onClick={handleDelete}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Hapus Laporan
              </Button>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
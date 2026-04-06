'use client';

import React from 'react';
import { Report } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface ReportCardProps {
  report: Report;
  onClick?: () => void;
}

export function ReportCard({ report, onClick }: ReportCardProps) {

  // ================= STATUS CONFIG =================
  const statusConfig: any = {
    menunggu: {
      label: 'Pending',
      bg: 'bg-yellow-900/20',
      border: 'border-yellow-500/50',
      text: 'text-yellow-200',
      icon: Clock,
    },
    diproses: {
      label: 'In Progress',
      bg: 'bg-blue-900/20',
      border: 'border-blue-500/50',
      text: 'text-blue-200',
      icon: AlertCircle,
    },
    selesai: {
      label: 'Completed',
      bg: 'bg-green-900/20',
      border: 'border-green-500/50',
      text: 'text-green-200',
      icon: CheckCircle,
    },
  };

  // default kalau status kosong
  const status = statusConfig[report.status] || statusConfig['menunggu'];
  const StatusIcon = status.icon;

  // ================= CATEGORY CONFIG =================
  const categoryConfig: any = {
    keamanan: { label: 'Security', color: 'bg-blue-600' },
    kriminal: { label: 'Crime', color: 'bg-red-600' },
    ketertiban: { label: 'Order & Conduct', color: 'bg-purple-600' },
  };

  const category = categoryConfig[report.kategori] || {
    label: 'Other',
    color: 'bg-slate-600',
  };

  // ================= PRIORITY CONFIG =================
  const priorityConfig: any = {
    normal: { label: 'Normal', color: 'bg-slate-600' },
    darurat: { label: 'Emergency', color: 'bg-red-600' },
  };

  const priority = priorityConfig[report.prioritas] || {
    label: 'Normal',
    color: 'bg-slate-600',
  };

  // ================= SAFE DESCRIPTION =================
  // Firestore lama: deskripsi
  // Firestore baru: isiLaporan
  const description =
    report.isiLaporan ||
    (report as any).deskripsi ||
    'Tidak ada deskripsi laporan';

  // ================= SAFE DATE =================
  let createdDate: Date | null = null;

  try {
    if (report.createdAt?.seconds) {
      // Firestore Timestamp
      createdDate = new Date(report.createdAt.seconds * 1000);
    } else if (report.createdAt) {
      // Sudah Date object
      createdDate = new Date(report.createdAt);
    }
  } catch {
    createdDate = null;
  }

  return (
    <Card
      className="bg-slate-800 border-slate-700 p-4 cursor-pointer hover:bg-slate-700/50 transition"
      onClick={onClick}
    >
      {/* HEADER */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1">
            {report.judul || 'Tanpa Judul'}
          </h3>

          <p className="text-sm text-slate-400">
            {description.toString().substring(0, 100)}...
          </p>
        </div>

        <StatusIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
      </div>

      {/* BADGES */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge className={`${category.color} text-white`}>
          {category.label}
        </Badge>

        <Badge className={`${priority.color} text-white`}>
          {priority.label}
        </Badge>

        <Badge className={`${status.bg} ${status.border} ${status.text}`}>
          {status.label}
        </Badge>
      </div>

      {/* INFO */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-slate-400">
          <span>Location:</span>
          <span className="text-slate-200">
            {report.lokasi || '-'}
          </span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Date:</span>
          <span className="text-slate-200">
            {createdDate ? formatDate(createdDate) : '-'}
          </span>
        </div>
      </div>

      {/* IMAGE */}
      {report.foto && (
        <img
          src={report.foto}
          alt={report.judul}
          className="mt-4 rounded-lg w-full h-40 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder.svg";
          }}
        />
      )}
    </Card>
  );
}

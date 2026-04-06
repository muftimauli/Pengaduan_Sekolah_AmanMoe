'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { createReport, uploadImage } from '@/lib/firestore-service';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

import { Upload } from 'lucide-react';

const CATEGORIES = [
  'Pencurian',
  'Kekerasan',
  'Penipuan',
  'Penyalahgunaan Narkoba',
  'Pelecehan',
  'Gangguan Ketertiban',
  'Kerusakan Properti',
  'Lainnya',
];

export default function ReportForm() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    location: '',
    image: null as File | null,
  });

  const [preview, setPreview] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  // input text
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // select kategori
  const handleCategoryChange = (value: string) => {
    setFormData(prev => ({ ...prev, category: value }));
  };

  // upload foto
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormData(prev => ({ ...prev, image: file }));

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  // 🔥 SUBMIT KE FIRESTORE (sama persis)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    if (!formData.category || !formData.title || !formData.description || !formData.location) {
      alert('Harap isi semua kolom wajib');
      return;
    }

    if (!user) {
      sessionStorage.setItem('pendingReport', JSON.stringify(formData));
      router.push('/login');
      return;
    }

    try {
      setSending(true);

      let imageUrl = '';

      if (formData.image) {
        imageUrl = await uploadImage(formData.image, user.uid);
      }

      await createReport({
        userId: user.uid,
        kategori: formData.category,
        judul: formData.title,
        deskripsi: formData.description,
        lokasi: formData.location,
        foto: imageUrl || null,
        status: 'menunggu',
        prioritas: 'normal',
      });

      alert('✅ Laporan berhasil dikirim!');

      setFormData({
        category: '',
        title: '',
        description: '',
        location: '',
        image: null,
      });
      setPreview(null);

      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
      console.error(error);
      alert('❌ Gagal mengirim laporan. Cek rules Firebase atau koneksi.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="report-form-section"
      className="py-16 sm:py-24 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-950 to-gray-950"
    >
      {/* Background pola digital subtle agar tidak polos */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.12),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_30px,rgba(59,130,246,0.05)_30px,rgba(59,130,246,0.05)_60px)]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Buat Laporan
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-blue-200/90 font-light">
            Laporkan insiden keamanan dengan detail akurat untuk penanganan cepat dan tepat
          </p>
        </div>

        {/* Card form dengan glassmorphism modern */}
        <div className="glass-form-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-indigo-950/50 p-8 sm:p-10 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-7">

            {/* Kategori */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white">
                Kategori Laporan *
              </label>
              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger className="w-full bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-cyan-400 focus:ring-cyan-500/30 transition-all">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent className="bg-indigo-950/95 border-white/10 text-white backdrop-blur-lg">
                  {CATEGORIES.map(cat => (
                    <SelectItem key={cat} value={cat} className="focus:bg-cyan-900/50">
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Judul */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white">
                Judul Laporan *
              </label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Ringkas insiden dalam satu kalimat"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-cyan-400 focus:ring-cyan-500/30 transition-all"
              />
            </div>

            {/* Deskripsi */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white">
                Deskripsi Detail *
              </label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={5}
                placeholder="Jelaskan detail kejadian, waktu, dan saksi jika ada"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-cyan-400 focus:ring-cyan-500/30 transition-all resize-y"
              />
            </div>

            {/* Lokasi */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white">
                Lokasi Kejadian *
              </label>
              <Input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Alamat lengkap atau patokan terdekat"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-cyan-400 focus:ring-cyan-500/30 transition-all"
              />
            </div>

            {/* Upload Foto */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white">
                Upload Foto (Opsional)
              </label>

              <label className="flex flex-col items-center justify-center px-6 py-10 border-2 border-dashed border-cyan-500/40 rounded-xl cursor-pointer hover:border-cyan-400 hover:bg-white/5 transition-all duration-300 group">
                <Upload className="w-10 h-10 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-base text-cyan-200 group-hover:text-cyan-100">
                  Klik atau drag foto di sini
                </p>
                <p className="text-sm text-cyan-300/70 mt-1">
                  Format: JPG, PNG (maks. 5MB)
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {preview && (
                <div className="mt-4 rounded-xl overflow-hidden border border-cyan-500/30 shadow-lg">
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-auto max-h-72 object-cover"
                  />
                </div>
              )}
            </div>

            {/* Tombol Submit */}
            <Button
              type="submit"
              size="lg"
              disabled={sending || loading}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-lg py-7 rounded-xl shadow-xl hover:shadow-cyan-700/40 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending
                ? 'Mengirim laporan...'
                : user
                ? 'Kirim Laporan'
                : 'Login untuk Melapor'}
            </Button>

          </form>
        </div>
      </div>

      {/* CSS tambahan untuk efek modern */}
      <style jsx global>{`
        .glass-form-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </section>
  );
}
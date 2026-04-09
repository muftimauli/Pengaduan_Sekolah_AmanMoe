'use client';

import React, { useEffect, useState } from 'react';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { Trash2, PlusCircle } from 'lucide-react';

interface Category {
  id: string;
  nama: string;
  warna: string;
}

interface Location {
  id: string;
  nama: string;
}

export default function KategoriPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);

  const [catForm, setCatForm] = useState({
    nama: '',
    warna: '#22c55e',
  });

  const [locForm, setLocForm] = useState({
    nama: '',
  });

  // ================= LOAD =================
  const loadData = async () => {
    const catSnap = await getDocs(collection(db, 'categories'));
    const locSnap = await getDocs(collection(db, 'locations'));

    setCategories(
      catSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as any),
      }))
    );

    setLocations(
      locSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as any),
      }))
    );

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // ================= ADD CATEGORY =================
  const addCategory = async () => {
    if (!catForm.nama) return alert('Nama kategori wajib diisi');

    await addDoc(collection(db, 'categories'), {
      nama: catForm.nama,
      warna: catForm.warna,
    });

    setCatForm({ nama: '', warna: '#22c55e' });
    loadData();
  };

  // ================= DELETE CATEGORY =================
  const deleteCategory = async (id: string) => {
    if (!confirm('Hapus kategori ini?')) return;

    await deleteDoc(doc(db, 'categories', id));
    loadData();
  };

  // ================= ADD LOCATION =================
  const addLocation = async () => {
    if (!locForm.nama) return alert('Nama lokasi wajib diisi');

    await addDoc(collection(db, 'locations'), {
      nama: locForm.nama,
    });

    setLocForm({ nama: '' });
    loadData();
  };

  // ================= DELETE LOCATION =================
  const deleteLocation = async (id: string) => {
    if (!confirm('Hapus lokasi ini?')) return;

    await deleteDoc(doc(db, 'locations', id));
    loadData();
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold">Kategori & Lokasi</h1>
        <p className="text-sm opacity-90">
          Kelola kategori laporan dan lokasi
        </p>
      </div>

      {/* ================= KATEGORI ================= */}
      <Card className="p-6 bg-white border border-green-100 shadow-sm">
        <h2 className="font-semibold text-lg mb-4 text-green-900">
          Kategori Laporan
        </h2>

        {/* FORM */}
        <div className="flex gap-3 mb-4 flex-wrap">
          <Input
            placeholder="Nama kategori"
            value={catForm.nama}
            onChange={(e) =>
              setCatForm({ ...catForm, nama: e.target.value })
            }
          />

          <input
            type="color"
            value={catForm.warna}
            onChange={(e) =>
              setCatForm({ ...catForm, warna: e.target.value })
            }
            className="w-12 h-10 rounded cursor-pointer"
          />

          <Button
            onClick={addCategory}
            className="bg-green-600 hover:bg-green-700"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            Tambah
          </Button>
        </div>

        {/* LIST */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl border flex justify-between items-center"
                style={{ borderColor: cat.warna }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: cat.warna }}
                  />
                  <span className="font-medium">{cat.nama}</span>
                </div>

                <Button
                  size="sm"
                  onClick={() => deleteCategory(cat.id)}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* ================= LOKASI ================= */}
      <Card className="p-6 bg-white border border-green-100 shadow-sm">
        <h2 className="font-semibold text-lg mb-4 text-green-900">
          Lokasi Laporan
        </h2>

        {/* FORM */}
        <div className="flex gap-3 mb-4">
          <Input
            placeholder="Contoh: Kelas X RPL 1"
            value={locForm.nama}
            onChange={(e) =>
              setLocForm({ nama: e.target.value })
            }
          />

          <Button
            onClick={addLocation}
            className="bg-green-600 hover:bg-green-700"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            Tambah
          </Button>
        </div>

        {/* LIST */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="p-4 rounded-xl border flex justify-between items-center"
              >
                <span>{loc.nama}</span>

                <Button
                  size="sm"
                  onClick={() => deleteLocation(loc.id)}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

    </div>
  );
}
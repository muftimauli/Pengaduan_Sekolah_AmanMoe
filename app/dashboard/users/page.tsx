'use client';

import React, { useEffect, useState } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';

import { Trash2, UserPlus } from 'lucide-react';

interface UserData {
  id: string;
  nama: string;
  username: string;
  role: 'admin' | 'petugas';
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    nama: '',
    username: '',
    password: '',
    role: 'petugas',
  });

  const [submitting, setSubmitting] = useState(false);

  // ================= LOAD USERS =================
  const loadUsers = async () => {
    const snapshot = await getDocs(collection(db, 'users'));
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as any),
    }));
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // ================= ADD USER =================
  const handleAddUser = async () => {
    if (!form.nama || !form.username || !form.password) {
      alert('Semua field wajib diisi!');
      return;
    }

    if (form.password.length < 6) {
      alert('Password minimal 6 karakter');
      return;
    }

    try {
      setSubmitting(true);

      await addDoc(collection(db, 'users'), {
        nama: form.nama,
        username: form.username,
        password: form.password,
        role: form.role,
        createdAt: new Date(),
      });

      setForm({
        nama: '',
        username: '',
        password: '',
        role: 'petugas',
      });

      loadUsers();

    } catch (err) {
      console.error(err);
      alert('Gagal menambahkan user');
    } finally {
      setSubmitting(false);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus user ini?')) return;

    await deleteDoc(doc(db, 'users', id));
    loadUsers();
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold">Manajemen User</h1>
        <p className="text-sm opacity-90">
          Tambah dan kelola akun admin & petugas
        </p>
      </div>

      {/* FORM TAMBAH */}
      <Card className="p-6 bg-white border border-green-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <UserPlus className="text-green-600" />
          <h2 className="font-semibold text-lg text-green-900">
            Tambah User Baru
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <Input
            placeholder="Nama lengkap"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
          />

          <Input
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

          <Input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <Select
            value={form.role}
            onValueChange={(val) => setForm({ ...form, role: val })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="petugas">Petugas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={handleAddUser}
          disabled={submitting}
          className="mt-4 bg-green-600 hover:bg-green-700"
        >
          {submitting ? 'Menyimpan...' : 'Tambah User'}
        </Button>
      </Card>

      {/* LIST USER */}
      <Card className="p-6 bg-white border border-green-100 shadow-sm">
        <h2 className="font-semibold text-lg mb-4 text-green-900">
          Daftar User
        </h2>

        {loading ? (
          <p className="text-sm text-gray-500">Memuat data...</p>
        ) : users.length === 0 ? (
          <p className="text-sm text-gray-500">
            Belum ada user
          </p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">

            {users.map((u) => (
              <div
                key={u.id}
                className="p-4 rounded-xl border border-green-100 bg-green-50 hover:shadow transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-green-900">
                      {u.nama}
                    </p>
                    <p className="text-sm text-green-700">
                      @{u.username}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium
                    ${
                      u.role === 'admin'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-blue-100 text-blue-600'
                    }`}
                  >
                    {u.role}
                  </span>
                </div>

                <Button
                  onClick={() => handleDelete(u.id)}
                  className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Hapus
                </Button>
              </div>
            ))}

          </div>
        )}
      </Card>

    </div>
  );
}
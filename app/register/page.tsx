'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UserRole } from '@/lib/types';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telp: '',
    password: '',
    confirmPassword: '',
    role: 'masyarakat' as UserRole,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, role: value as UserRole }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Password tidak cocok');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password minimal 8 karakter');
      return;
    }

    setLoading(true);

    try {
      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // Create user profile in Firestore with masyarakat role only
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        uid: userCredential.user.uid,
        nama: formData.nama,
        email: formData.email,
        telp: formData.telp,
        role: 'masyarakat', // Always set to masyarakat for public registration
        createdAt: new Date(),
      });

      router.push('/');
    } catch (err: any) {
      const errMessage = err.code === 'auth/email-already-in-use'
        ? 'Email sudah terdaftar'
        : err.code === 'auth/weak-password'
        ? 'Password terlalu lemah'
        : err.message || 'Gagal membuat akun';
      setError(errMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border bg-card">
        <div className="p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Daftar</h1>
            <p className="text-muted-foreground">Buat akun Lapor Aman untuk mulai melaporkan</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Nama Lengkap
              </label>
              <Input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Nama Anda"
                className="bg-input border-border"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Email
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                className="bg-input border-border"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                No. Telepon
              </label>
              <Input
                type="tel"
                name="telp"
                value={formData.telp}
                onChange={handleChange}
                placeholder="+62 812 3456 7890"
                className="bg-input border-border"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Password
              </label>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimal 8 karakter"
                className="bg-input border-border"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Konfirmasi Password
              </label>
              <Input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Ulangi password"
                className="bg-input border-border"
                required
              />
            </div>

            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
              <p className="text-xs text-foreground">
                Dengan mendaftar, Anda setuju dengan <a href="#" className="text-primary font-semibold">Kebijakan Privasi</a> dan <a href="#" className="text-primary font-semibold">Syarat Layanan</a> kami.
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/30 text-destructive p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              size="lg"
              className="w-full font-semibold"
            >
              {loading ? 'Membuat akun...' : 'Buat Akun'}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            <p>Sudah punya akun?</p>
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Masuk di sini
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // login firebase auth
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const uid = cred.user.uid;

      // ambil data user firestore
      const userDoc = await getDoc(doc(db, 'users', uid));

      if (!userDoc.exists()) {
        setError('Data user tidak ditemukan di database');
        setLoading(false);
        return;
      }

      const userData = userDoc.data();
      const role = userData.role;

      // 🔴 PAKSA REDIRECT BERDASARKAN ROLE
      // TIDAK ADA redirect param lagi

      if (role === 'admin' || role === 'petugas') {
        router.replace('/dashboard');
      } else {
        router.replace('/');
      }

    } catch (err: any) {
      const errMessage =
        err.code === 'auth/user-not-found'
          ? 'Email tidak ditemukan'
          : err.code === 'auth/wrong-password'
          ? 'Password salah'
          : 'Gagal melakukan login';

      setError(errMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">

      {/* tombol kembali */}
      <button
        onClick={() => router.push('/')}
        className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">Kembali</span>
      </button>

      <Card className="w-full max-w-md border-border bg-card">
        <div className="p-8 space-y-6">

          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Masuk
            </h1>
            <p className="text-muted-foreground">
              Akses akun Lapor Aman Anda untuk melaporkan kejadian
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                required
              />
            </div>

            {/* password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {/* error */}
            {error && (
              <div className="flex gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                <p className="text-sm text-red-500">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              size="lg"
              className="w-full font-semibold"
            >
              {loading ? 'Sedang masuk...' : 'Masuk'}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Belum punya akun?{' '}
            <Link href="/register" className="text-primary font-semibold hover:underline">
              Daftar disini
            </Link>
          </div>

        </div>
      </Card>
    </div>
  );
}

import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Lapor Aman</h3>
            <p className="opacity-80 text-sm leading-relaxed">
              Platform resmi pelaporan keamanan dan ketertiban masyarakat yang aman, terpercaya, dan responsif.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Beranda</a></li>
              <li><a href="#report-form-section" className="opacity-80 hover:opacity-100 transition-opacity">Buat Laporan</a></li>
              <li><a href="#about-section" className="opacity-80 hover:opacity-100 transition-opacity">Tentang Kami</a></li>
              <li><a href="/login" className="opacity-80 hover:opacity-100 transition-opacity">Login</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Dukungan</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Pusat Bantuan</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">FAQ</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Hubungi Kami</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Feedback</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Kontak</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="opacity-80">(021) 3456-7890</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="mailto:info@laporaman.id" className="opacity-80 hover:opacity-100 transition-opacity">
                  info@laporaman.id
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="opacity-80">Jakarta Pusat, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom Info */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs opacity-70">
          <div className="flex flex-wrap gap-6">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Kebijakan Akses</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Pernyataan Aksesibilitas</a>
          </div>
          <p>© 2024 Lapor Aman. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

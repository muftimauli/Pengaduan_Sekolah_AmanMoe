import React from 'react';
import { Shield, Users, CheckCircle, Lock } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Aman & Terpercaya',
      description: 'Sistem enkripsi tingkat tinggi menjamin keamanan data pelapor dan laporan',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Respon Cepat',
      description: 'Tim terlatih siap merespons laporan Anda dalam waktu singkat',
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Tindak Lanjut Nyata',
      description: 'Setiap laporan ditangani dengan serius dan mendapat tindak lanjut transparan',
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Privasi Terlindungi',
      description: 'Identitas pelapor dilindungi sesuai dengan regulasi perlindungan data',
    },
  ];

  return (
    <section id="about-section" className="py-16 sm:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Tentang Lapor Aman</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Platform pelaporan keamanan dan ketertiban masyarakat yang dirancang untuk memberikan
            suara kepada komunitas dan mendorong akuntabilitas dari otoritas yang berwenang
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Misi Kami</h3>
            <p className="text-muted-foreground leading-relaxed">
              Menyediakan platform yang aman, mudah diakses, dan efisien untuk warga masyarakat
              melaporkan insiden keamanan dan gangguan ketertiban dengan percaya diri, sehingga
              dapat ditindaklanjuti dengan cepat dan profesional oleh petugas yang berwenang.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Visi Kami</h3>
            <p className="text-muted-foreground leading-relaxed">
              Membangun komunitas yang aman, tertib, dan sejahtera melalui komunikasi yang
              transparan, responsif, dan kolaboratif antara masyarakat dan institusi keamanan.
              Menciptakan ekosistem kepercayaan untuk semua.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Keunggulan Lapor Aman</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-4 p-6 border border-border rounded-lg hover:border-primary transition-colors">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Management Info */}
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Pengelola Sistem</h3>
          <p className="text-muted-foreground mb-2">
            Lapor Aman adalah sistem informasi resmi yang dikelola oleh
          </p>
          <p className="text-xl font-bold text-primary mb-4">
            Kementerian Dalam Negeri & Dinas Kepolisian Daerah
          </p>
          <p className="text-muted-foreground">
            Berkomitmen untuk memberikan layanan terbaik bagi masyarakat dalam melaporkan insiden keamanan
            dan gangguan ketertiban dengan profesional, transparan, dan akuntabel.
          </p>
        </div>
      </div>
    </section>
  );
}

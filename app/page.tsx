import Navbar from '@/components/navbar';
import Hero from '@/components/landing/hero';
import ReportForm from '@/components/landing/report-form';
import Statistics from '@/components/landing/statistics';
import About from '@/components/landing/about';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="min-h-[200vh] bg-background">

      <Navbar />

      {/* HERO FIXED (stay di layar) */}
      <div className="fixed inset-0 z-0">
        <Hero />
      </div>

      {/* SPACER biar bisa scroll */}
      <div className="h-screen" />

      {/* CONTENT MASUK DARI BAWAH */}
      <main className="relative z-10 bg-transparent">
        <ReportForm />
        <Statistics />
        <About />
        <Footer />
      </main>

    </div>
  );
}
import Navbar from '@/components/navbar';
import Hero from '@/components/landing/hero';
import ReportForm from '@/components/landing/report-form';
import Statistics from '@/components/landing/statistics';
import About from '@/components/landing/about';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Landing Content */}
      <main className="flex-1">
        <Hero />
        <ReportForm />
        <Statistics />
        <About />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

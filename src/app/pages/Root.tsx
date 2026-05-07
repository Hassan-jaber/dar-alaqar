import { Outlet } from 'react-router';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { FavoritesProvider } from '../context/FavoritesContext';

export function Root() {
  return (
    <FavoritesProvider>
      <div dir="rtl" className="min-h-screen bg-white overflow-x-hidden">
        <FloatingWhatsApp />
        <Header />
        {/* pt-16 on mobile (h-16 header), pt-20 on sm+ (h-20 header) */}
        <main className="pt-16 sm:pt-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </FavoritesProvider>
  );
}

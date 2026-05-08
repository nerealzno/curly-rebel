import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function MainLayout() {
  return (
    <div className="full-width-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>
      <div style={{ flexShrink: 0 }}>
        <Footer />
      </div>
    </div>
  );
}

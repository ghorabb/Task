import Footer from './Footer';
import Header from './Header';
import { Outlet } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

function AppLayout() {
  return (
    <div className="flex flex-col">
      <Header />
      <div>
        <main className="flex-1">
          <ScrollToTop />
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default AppLayout;

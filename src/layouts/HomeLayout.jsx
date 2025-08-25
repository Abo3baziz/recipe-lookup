import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function HomeLayout() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <div className="grow flex justify-center place-items-center">
        <Outlet />
      </div>
      <Footer />
    </main>
  );
}

export default HomeLayout;

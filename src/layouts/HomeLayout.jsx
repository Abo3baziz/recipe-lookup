import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

function HomeLayout() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <div className="grow flex justify-center place-items-center">
        <Outlet />
      </div>
    </main>
  );
}

export default HomeLayout;

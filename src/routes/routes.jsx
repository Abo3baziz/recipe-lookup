import { createBrowserRouter } from 'react-router';
import HomeLayout from '../layouts/HomeLayout';
import Home, { action as homeAction } from '../pages/Home';
import About from '../pages/About';
import NotFound from '../pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout,
    children: [
      { index: true, Component: Home, action: homeAction },
      { path: 'about', Component: About },
    ],
  },
  { path: '*', Component: NotFound },
]);

export default router;

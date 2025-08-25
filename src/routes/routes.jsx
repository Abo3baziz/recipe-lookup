import { createBrowserRouter } from 'react-router';
import HomeLayout from '../layouts/HomeLayout';
import Home, { action as homeAction } from '../pages/Home';
import About from '../pages/About';
import NotFound from '../pages/NotFound';
import Recipe, { loader as loaderRecipe } from '../pages/Recipe';

const router = createBrowserRouter([
  {
    Component: HomeLayout,
    children: [
      { index: true, Component: Home, action: homeAction },
      { path: 'about', Component: About },
      { path: 'recipe/:id', Component: Recipe, loader: loaderRecipe },
    ],
  },
  { path: '*', Component: NotFound },
]);

export default router;

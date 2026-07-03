import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppRoute } from '@/shared/config';
import { HomePage } from '@/pages/home';
import { RootLayout } from '../layouts/RootLayout';

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: AppRoute.Home,
        element: <HomePage />,
      },
      {
        path: '*',
        element: <HomePage />,
      },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;

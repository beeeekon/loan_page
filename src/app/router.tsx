import { createBrowserRouter } from 'react-router-dom';
import { LoanPage } from '../pages/loan';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LoanPage />,
  },
  {
    path: '/loan',
    element: <LoanPage />,
  },
]);
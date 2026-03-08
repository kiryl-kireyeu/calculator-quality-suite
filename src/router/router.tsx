import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { HomePage } from '../pages/home/ui/HomePage';
import { CurrencyExchangePage } from '../pages/currency-exchange/ui/CurrencyExchangePage';
import { CryptoExchangePage } from '../pages/crypto-exchange/ui/CryptoExchangePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'currency',
        element: <CurrencyExchangePage />,
      },
      {
        path: 'crypto',
        element: <CryptoExchangePage />,
      },
    ],
  },
]);

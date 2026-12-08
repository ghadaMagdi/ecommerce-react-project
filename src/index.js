import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import AllAbout from './About/AllAbout';
import AllProducts from './Products/AllProducts';
import ScrollToTop from 'react-scroll-to-top';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import AllDownload from './Download/AllDownload';
import AllSingleProduct from './SingleProduct/AllSingleProduct';
import { AllData } from './Data/AllData';
import AllCart from './Cart/AllCart';
import { CartProvider } from 'react-use-cart';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: 'about',
    element: <AllAbout />,
  },
  {
    path: 'download',
    element: <AllDownload />,
  },
  {
    path: 'singleproduct/:id',
    element: <AllSingleProduct />,
  },
  {
    path: 'products',
    element: <AllProducts />,
  },
  {
    path: 'Cart',
    element: <AllCart />,
  }
]);

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(
  
    <AllData>
      <ScrollToTop smooth />
      <RouterProvider router={router} />

    </AllData>
  
);

reportWebVitals();
import React from 'react';

import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import MyBooking from '../pages/MyBooking/MyBooking';
import Blogs from '../pages/Blogs/Blogs';
import ContactUs from '../pages/ContactUs/ContactUs';
import LawyerDetails from '../pages/LawyerDetails/LawyerDetails';

  
  export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root/>,
      errorElement:<ErrorPage/>,
      hydrateFallbackElement: <h1>loading....</h1>,
      children: [
        {
            index: true,
            loader:()=>fetch('/lawyers.json'),
            path: '/',
            Component: Home,

        },
        {
          path:'/my-Booking',
          Component: MyBooking,
        },
        {
          path:'/blogs',
          Component: Blogs,
          loader:()=>fetch('/blogs.json'),
          
        },
        {
          path:'/contact-us',
          Component: ContactUs,
          
        },
        {
          path:'/lawyer-details/:id',
          loader:()=>fetch('/lawyers.json'),
          Component: LawyerDetails,
        },
        
      ]
    },
  ]);
  
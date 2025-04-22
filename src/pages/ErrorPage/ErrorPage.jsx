import React from "react";
import pageError from "../../assets/page-404.jpg";
import { Link } from "react-router";
import Navbar from "../../components/Header/Navbar";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar></Navbar>
      <div className="flex-grow flex flex-col justify-center items-center text-center px-4 py-10">
        <img src={pageError} className="w-full max-w-md mb-6" alt="page not found" />
        <h1 className="text-4xl font-bold text-red-600 mb-3">404-Page Not Found</h1>
        <p className="text-gray-600 mb-6 max-w-xl">Oops! The page yor're looking for doesn't exist.</p>
        <Link to="/">
          <button className="bg-[#0ea106] hover:bg-green-700 text-white px-6 py-3 rounded font-semibold shadow transition duration-300">
            <p>Go Back Home</p>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;

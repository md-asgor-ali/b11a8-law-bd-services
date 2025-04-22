import React from "react";
import Navbar from "../../components/Header/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../../components/Footer/Footer";

const Root = () => {
  const navigation = useNavigation();

  return (
    <div>
      <Navbar />

      {/* DaisyUI Spinner */}
      {navigation.state === "loading" && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-60 z-50">
          <span className="loading loading-bars loading-xl text-primary"></span>
        </div>
      )}

      <div className="min-h-[calc(100vh-280px)]">
        <div className="max-w-screen-2xl mx-auto px-8">
          <Outlet />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Root;

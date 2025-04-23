import React from "react";
import footerlogo from "../../assets/logo-footer.png";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8">
      <div className="container mx-auto flex flex-col items-center justify-center space-y-4">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-2">
          <div>
            <img src={footerlogo} alt="" />
          </div>
          <h1 className="text-xl font-bold">Law.BD</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-[#0ea106] underline font-semibold"
                : "hover:text-gray-300"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/my-booking"
            className={({ isActive }) =>
              isActive
                ? "text-[#0ea106] underline font-semibold"
                : "hover:text-gray-300"
            }
          >
            My-Bookings
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              isActive
                ? "text-[#0ea106] underline font-semibold"
                : "hover:text-gray-300"
            }
          >
            Blogs
          </NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) =>
              isActive
                ? "text-[#0ea106] underline font-semibold"
                : "hover:text-gray-300"
            }
          >
            Contact Us
          </NavLink>
        </nav>

        {/* Divider */}
        <div className="w-full border-t border-dashed border-gray-700 my-4"></div>

        {/* Social Icons */}
        <div className="flex space-x-6 items-center">
          <a
            href="https://web.facebook.com/?_rdc=1&_rdr#"
            target="_blank"
            className="text-blue-600 hover:text-blue-400"
          >
            <FaFacebookF size={20} />
          </a>
          <a href="https://x.com/home" target="_blank" className="text-blue-600 hover:text-blue-400">
            <FaXTwitter size={20} />
          </a>

          <a href="https://www.linkedin.com/" target="_blank" className="text-blue-500 hover:text-blue-300">
            <FaLinkedinIn size={20} />
          </a>
          <a href="https://www.youtube.com/" target="_blank" className="text-red-600 hover:text-red-400">
            <FaYoutube size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React from "react";
import logo from "../../assets/logo.png";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100  lg:px-8 container mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>

          {/* Navigation Links */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold text-xl text-[#0F0F0F70]"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#0ea106] underline font-bold"
                    : "text-[#0F0F0F70]"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-booking"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#0ea106] underline font-bold"
                    : "text-[#0F0F0F70]"
                }
              >
                My-Booking
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blogs"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#0ea106] underline font-bold"
                    : "text-[#0F0F0F70]"
                }
              >
                Blogs
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact-us"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#0ea106] underline font-bold"
                    : "text-[#0F0F0F70]"
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="flex">
          <div>
            <img className="w-[42px] h-[42px]" src={logo} alt="" />
          </div>
          <div className=" font-extrabold text-3xl ">Law.BD</div>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold text-xl text-[#0F0F0F70]">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-[#0ea106] underline font-bold"
                  : "text-[#0F0F0F70]"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-booking"
              className={({ isActive }) =>
                isActive
                  ? "text-[#0ea106] underline font-bold"
                  : "text-[#0F0F0F70]"
              }
            >
              My-Booking
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blogs"
              className={({ isActive }) =>
                isActive
                  ? "text-[#0ea106] underline font-bold"
                  : "text-[#0F0F0F70]"
              }
            >
              Blogs
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact-us"
              className={({ isActive }) =>
                isActive
                  ? "text-[#0ea106] underline font-bold"
                  : "text-[#0F0F0F70]"
              }
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <button>
          <a className="btn rounded-full bg-[#0ea106] text-white font-bold">
            Contact Now
          </a>
        </button>
      </div>
    </div>
  );
};

export default Navbar;

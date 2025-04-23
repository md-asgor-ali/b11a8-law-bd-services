import React, { useEffect, useState } from "react";
import { Link } from "react-router"; // Changed to 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
} from "recharts";

// Triangle Bar Path Function
const getPath = (x, y, width, height) => {
  return `M${x},${y + height}
          C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
          ${x + width / 2}, ${y}
          C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${
    y + height
  }
          ${x + width}, ${y + height}
          Z`;
};

// Triangle Bar Shape Component
const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const colors = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
  "#F1948A",
];

const MyBooking = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(stored);
  }, []);

  const handleCancel = (id) => {
    const updated = bookings.filter((booking) => booking.id !== id);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
    toast.success("Appointment cancelled successfully!");
  };

  return (
    <div className="container mx-auto p-5 bg-white rounded-lg shadow-md py-10">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          My Today Appointments
        </h2>
        <p className="text-gray-600 text-sm">
          Our platform connects you with verified, experienced Lawyers across
          various specialties - all at your convenience.
        </p>
      </div>

      {bookings.length === 0 ? (
        <>
          <p className="text-center text-gray-500 mb-4">
            No appointments booked yet.
          </p>
          <div className="text-center">
            <Link to="/">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold shadow transition duration-300">
                Book An Appointment
              </button>
            </Link>
          </div>
        </>
      ) : (
        <>
          {/* Chart at the Top */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-gray-800 text-center mb-4">
              Appointment Fees Overview
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={bookings}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Bar
                  dataKey="fee"
                  shape={<TriangleBar />}
                  label={{ position: "top" }}
                >
                  {bookings.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Appointments List */}
          {bookings.map((lawyer) => (
            <div
              key={lawyer.id}
              className="mb-5 border-b border-dashed border-b-gray-200 pb-5"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {lawyer.name}
                  </h3>
                  <p className="text-sm text-gray-500">{lawyer.specialty}</p>
                </div>
                <span className="text-sm font-semibold text-gray-600">
                  Appointment Fee:{" "}
                  <span className="text-green-600 font-bold">
                    {lawyer.fee}
                  </span>
                </span>
              </div>
              <button
                onClick={() => handleCancel(lawyer.id)}
                className="mt-3 border border-red-500 text-red-500 font-bold py-2 px-4 rounded-full w-full hover:bg-red-50 transition"
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </>
      )}

      <ToastContainer />
    </div>
  );
};

export default MyBooking;

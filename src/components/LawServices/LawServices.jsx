import React from 'react';
import {
  FaUserTie,
  FaStar,
  FaGavel,
  FaUsers,
} from 'react-icons/fa';
import CountUp from 'react-countup';

const LawServices = () => {
  return (
    <div className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
          We Provide Best Law Services
        </h2>
        <p className="mt-2 text-lg text-gray-500">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="bg-gray-100 rounded-lg p-6 flex flex-col items-center justify-center">
            <div className="text-3xl text-blue-500 mb-2">
              <FaUserTie />
            </div>
            <div className="text-4xl font-bold text-gray-800">
              <CountUp end={199} duration={2.75} />+
            </div>
            <p className="mt-1 text-gray-500 text-sm">Total Lawyer</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 flex flex-col items-center justify-center">
            <div className="text-3xl text-yellow-500 mb-2">
              <FaStar />
            </div>
            <div className="text-4xl font-bold text-gray-800">
              <CountUp end={467} duration={2.75} />+
            </div>
            <p className="mt-1 text-gray-500 text-sm">Total Reviews</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 flex flex-col items-center justify-center">
            <div className="text-3xl text-green-500 mb-2">
              <FaGavel />
            </div>
            <div className="text-4xl font-bold text-gray-800">
              <CountUp end={1900} duration={2.75} />+
            </div>
            <p className="mt-1 text-gray-500 text-sm">Cases Initiated</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 flex flex-col items-center justify-center">
            <div className="text-3xl text-purple-500 mb-2">
              <FaUsers />
            </div>
            <div className="text-4xl font-bold text-gray-800">
              <CountUp end={300} duration={2.75} />+
            </div>
            <p className="mt-1 text-gray-500 text-sm">Total Staffs</p>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default LawServices;
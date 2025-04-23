import React from "react";
import { Link } from "react-router";

const Lawyer = ({ lawyer }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow p-4 flex items-center gap-4 w-full max-w-md mx-auto">
      {/* Image */}
      <div className=" h-30 w-30 rounded overflow-hidden border border-gray-300 flex-shrink-0">
        <img
          src={lawyer.image}
          alt={lawyer.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Lawyer Info */}
      <div className="flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Available
          </span>
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {lawyer.experience}
          </span>
        </div>

        {/* Name & Specialty */}
        <h3 className="text-lg font-semibold text-gray-800">{lawyer.name}</h3>
        <p className="text-sm text-gray-600">{lawyer.specialty}</p>

        {/* License */}
        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
          <span className="text-sm">&reg;</span>
          License No: {lawyer.license}
        </p>

        {/* View Details Button */}
        <Link to={`/lawyer-details/${lawyer.id}`}>
          <button className="mt-2 border hover:text-white hover:bg-blue-600 text-blue-500 text-sm font-semibold px-12 py-1.5 rounded-full cursor-pointer">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Lawyer;

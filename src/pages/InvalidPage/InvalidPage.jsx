
import React from "react";
import { Link } from "react-router";

const InvalidPage = ({ singleLawyer }) => {
  return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-black-600 mb-4">No Lawyer Found!!</h2>
      <p className="text-gray-500">
        No Lawyer Found with this License No - <span className="text-red-500 font-bold">{singleLawyer.license}</span>
      </p>
      <Link to="/">
        <button className="bg-[#0ea106] hover:bg-green-700 text-white px-6 py-3 rounded font-semibold shadow cursor-pointer transition duration-300 mt-4">
          View All Lawyers
        </button>
      </Link>
    </div>
  );
};

export default InvalidPage;




// const expectedDoctor = doctors.find()
// if(!expectedDoctor){
// return "ei doctor ta pawa jay nai"

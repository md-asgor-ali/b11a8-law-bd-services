import React, { Suspense, useEffect, useState } from "react";
import Lawyer from "../Lawyer/Lawyer";

const Lawyers = ({ data }) => {

    const [displayLawyers, setDisplayLawyers] = useState([]);
    const [showAll, setShowAll] = useState(false);
    useEffect(() =>{
        if (showAll) {
            setDisplayLawyers(data)
        }else{
            setDisplayLawyers(data.slice(0, 6))
        }
    },[data, showAll]);


  return (
    <div className="my-10">
      <h2 className="text-3xl font-bold mb-2 text-center">Our Best Lawyers</h2>
      <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-center">
        Our platform connects you with verified, experienced Lawyers across
        various specialties — all at your convenience. Whether it’s a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>
      <Suspense fallback={<span>Loading.......</span>}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayLawyers.map((lawyer) => (
            <Lawyer key={lawyer.id} lawyer={lawyer}></Lawyer>
          ))}
        </div>
      </Suspense>
      <div className="flex justify-center py-5">
        {" "}
        {/* Parent container with flex and justify-center */}
        <button onClick={() =>setShowAll(!showAll)} className="text-center">
          <a className="btn rounded-full bg-[#0ea106] text-white font-bold">
          {showAll ? 'Show Less' : 'Show All'}

          </a>
        </button>
      </div>
    </div>
  );
};

export default Lawyers;

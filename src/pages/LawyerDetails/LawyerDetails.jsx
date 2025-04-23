import React from "react";
import { NavLink, useLoaderData, useNavigate, useParams } from "react-router";
import { CgDanger } from "react-icons/cg";
import { ToastContainer, toast } from "react-toastify";
import InvalidPage from "../InvalidPage/InvalidPage";

const LawyerDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();

  const singleLawyer = data.find((single) => single.id === parseInt(id));

  if (!singleLawyer) {
    return <InvalidPage id={id} />;
  }

  const handleBookings = () => {
    const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const alreadyBooked = existingBookings.find(
      (booking) => booking.id === singleLawyer.id
    );

    if (alreadyBooked) {
      toast.error(`You have already booked ${singleLawyer.name}`);
    } else {
      const updatedBookings = [...existingBookings, singleLawyer];
      localStorage.setItem("bookings", JSON.stringify(updatedBookings));

      toast.success(`Successfully booked ${singleLawyer.name}`);
      setTimeout(() => {
        navigate("/my-Booking");
      }, 1500); // wait 1.5 seconds
    }
  };

  return (
    <div className="container mx-auto py-6">
      <div className="bg-gray-100 rounded-lg p-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Lawyer’s Profile Details</h2>
        <p className="text-gray-600">
          A dedicated legal professional committed to providing clients with
          insightful counsel and strong representation. Offers experience in
          various areas of law and a pragmatic approach to each case.
        </p>
      </div>

      <div className="my-8">
        <div className="bg-white border flex flex-col md:flex-row  border-gray-200 rounded-xl shadow p-4 items-center gap-4 ">
          {/* Image */}
          <div className=" h-60 w-70 rounded overflow-hidden border border-gray-300 flex-shrink-0">
            <img
              src={singleLawyer.image}
              alt={singleLawyer.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Lawyer Info */}
          <div className="flex-1">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {singleLawyer.experience}
              </span>
            </div>

            {/* Name & Specialty */}
            <h3 className="text-lg font-semibold text-gray-800">
              {singleLawyer.name}
            </h3>
            <p className="text-sm text-gray-600">{singleLawyer.specialty}</p>

            {/* License */}
            <p className="text-xs text-gray-500 mt-1">
              <span className="mr-1">&reg;</span>License No:{" "}
              {singleLawyer.license}
            </p>

            <p className="my-2 flex items-center gap-2 flex-wrap">
              <span className="font-semibold">Availability:</span>
              {singleLawyer.availability.map((day, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
                >
                  {day}
                </span>
              ))}
            </p>

            <p>
              Consultation Fee:{" "}
              <span className="text-[#0ea106] font-bold">
                {" "}
                {singleLawyer.fee}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Book an Appointment */}
      <div className="bg-white  border border-gray-200 rounded-xl shadow p-4">
        <h1 className="text-2xl my-4 border-b border-dashed border-b-gray-200 pb-5 font-bold text-center">
          Book An Appointment
        </h1>
        <div className="flex justify-between items-center mb-3 border-b border-dashed border-b-gray-200 pb-5">
          <h3 className="text-lg font-semibold text-gray-800">Availability</h3>
          <span className="inline-block bg-green-100 text-green-700 rounded-full px-2 py-1 text-xs font-semibold">
            Lawyer Available Today
          </span>
        </div>
        <div className="bg-yellow-100 text-yellow-700 border border-yellow-200 rounded-md p-3 mb-4 text-sm">
          <p className="flex ">
            <CgDanger size={20} />
            Discover the qualifications and accomplishments of our dedicated
            lawyers. We are committed to providing top-tier legal services, and
            our profiles showcase the diverse skills and backgrounds of our
            team. Find the perfect attorney to advocate for you.
          </p>
        </div>

        <button
          onClick={handleBookings}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-3 rounded-full w-full"
        >
          Book Appointment Now toast
        </button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default LawyerDetails;

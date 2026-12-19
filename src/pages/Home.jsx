import React from "react";
import logo from "../assets/logo.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F0E9DD]">
      <div className="flex items-center">
        <img src={logo} alt="logo" className="w-20 h-20" />

        <div className="flex flex-1 justify-center items-center gap-20">
          <h1> Home </h1>
          <h1> About </h1>
        </div>
      </div>
      <div className="min-h-screen flex flex-col items-center justify-center gap-10">
        <h1 className="text-5xl">Welcome to Our Apartment Rental Website</h1>
        <p className="text-lg mt-4">
          We offer a wide range of apartments for rent in various locations.
          Browse through our listings and find your perfect home today. 
        </p>
      </div>
    </div>
  );
}

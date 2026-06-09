import React from "react";
import heroImage from "../assets/marketing.jpg";
import { FaUsers, FaChartLine, FaCheckCircle } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-28 bg-gradient-to-r from-slate-100 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 items-center gap-10">

          {/* Left Side */}
          <div>

            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-5 py-3 rounded-full font-semibold mb-6">
              ● WE ARE A DIGITAL MARKETING AGENCY
            </div>

            <h1 className="text-6xl font-bold leading-tight">
              Grow Your
              <br />
              Business With
              <br />
              <span className="text-blue-600">
                Digital Marketing
              </span>
            </h1>

            <p className="text-gray-600 text-xl mt-6 max-w-xl">
              We help businesses increase sales, generate leads,
              and build a strong online presence through modern
              marketing strategies.
            </p>

            <div className="flex gap-5 mt-10">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl hover:bg-blue-700 transition">
                Get Started →
              </button>

              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-2xl hover:bg-blue-600 hover:text-white transition">
                View Portfolio →
              </button>
            </div>

           
          </div>

          {/* Right Side Image */}
          <div className="relative">

            <img
              src={heroImage}
              alt="Digital Marketing Team"
              className="w-full rounded-3xl shadow-2xl object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
import React from "react";

import restaurantImg from "../assets/restaurant.jpg";
import realestateImg from "../assets/realestate.jpg";
import ecommerceImg from "../assets/ecommerce.jpg";
import travelImg from "../assets/travel.jpg";

function Portfolio() {
  const projects = [
    {
      title: "Restaurant Website",
      image: restaurantImg,
    },
    {
      title: "Real Estate Website",
      image: realestateImg,
    },
    {
      title: "E-Commerce Store",
      image: ecommerceImg,
    },
    {
      title: "Travel Agency",
      image: travelImg,
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Our Portfolio
          </h2>

          <p className="text-gray-600 mt-4">
            Some of our recent projects and success stories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl shadow-lg group"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="p-6 bg-white">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  Modern responsive design with premium user experience.
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Portfolio;
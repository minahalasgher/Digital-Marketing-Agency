import React from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "John Smith",
      role: "Business Owner",
      review:
        "Amazing service! Our website traffic increased significantly after working with this agency.",
    },
    {
      name: "Sarah Johnson",
      role: "Restaurant Manager",
      review:
        "Professional team and outstanding results. Highly recommended!",
    },
    {
      name: "Michael Brown",
      role: "CEO",
      review:
        "They delivered exactly what we needed. Great communication and support.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 mt-4">
            Trusted by businesses around the world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600 mb-6">
                "{item.review}"
              </p>

              <h3 className="font-bold text-lg">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.role}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
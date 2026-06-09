import React from "react";

function Stats() {
  const stats = [
    {
      number: "500+",
      title: "Happy Clients",
    },
    {
      number: "1200+",
      title: "Projects Completed",
    },
    {
      number: "98%",
      title: "Client Satisfaction",
    },
    {
      number: "10+",
      title: "Years Experience",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <h2 className="text-4xl font-bold text-blue-600">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-600 font-medium">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;
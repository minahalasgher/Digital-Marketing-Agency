import React from "react";

function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "Modern and responsive websites built with the latest technologies.",
    },
    {
      title: "SEO Optimization",
      description:
        "Improve your website ranking and get more organic traffic.",
    },
    {
      title: "Social Media Marketing",
      description:
        "Grow your audience and increase engagement on social platforms.",
    },
    {
      title: "Graphic Design",
      description:
        "Creative and professional designs for your business.",
    },
    {
      title: "Google Ads",
      description:
        "Reach potential customers with targeted advertising campaigns.",
    },
    {
      title: "Content Marketing",
      description:
        "High-quality content that attracts and converts visitors.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Our Services
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We provide complete digital solutions to help
            businesses grow faster and smarter.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-3 transition duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-5">
                🚀
              </div>

              <h3 className="text-xl font-bold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
import React from "react";

function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$99",
      features: [
        "1 Landing Page",
        "Responsive Design",
        "Basic SEO",
        "Contact Form",
      ],
    },
    {
      name: "Standard",
      price: "$299",
      popular: true,
      features: [
        "5 Pages Website",
        "Premium Design",
        "Advanced SEO",
        "Speed Optimization",
      ],
    },
    {
      name: "Premium",
      price: "$599",
      features: [
        "10+ Pages Website",
        "Custom Design",
        "Full SEO Setup",
        "Priority Support",
      ],
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Pricing Plans
          </h2>

          <p className="text-gray-600 mt-4">
            Choose the perfect plan for your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 ${
                plan.popular ? "border-2 border-blue-600" : ""
              }`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold">
                {plan.name}
              </h3>

              <h2 className="text-5xl font-bold text-blue-600 my-6">
                {plan.price}
              </h2>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i}>✔ {feature}</li>
                ))}
              </ul>

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
                Get Started
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;
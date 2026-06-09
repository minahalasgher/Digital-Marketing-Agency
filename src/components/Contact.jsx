import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Contact Us
          </h2>

          <p className="text-gray-600 mt-4">
            Ready to grow your business? Get in touch today.
          </p>
        </div>

        <div className="bg-gray-50 p-8 md:p-12 rounded-3xl shadow-lg">

          <form className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="md:col-span-2 p-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="md:col-span-2 p-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="md:col-span-2 bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
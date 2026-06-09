import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {/* Logo */}
          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              AgencyPro
            </h2>

            <p className="mt-4 text-gray-400">
              Helping businesses grow with modern digital solutions.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>Services</li>
              <li>Portfolio</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">
              Services
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Web Development</li>
              <li>SEO</li>
              <li>Marketing</li>
              <li>Branding</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">
              Contact
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>info@agency.com</li>
              <li>+92 300 1234567</li>
              <li>Pakistan</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 AgencyPro. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
import React from "react";
import {
  Phone,
  Email,
  Facebook,
  Twitter,
  Instagram,
  LocationOn,
} from "@mui/icons-material";

import companyLogo from "../Images/companyLogo.webp"

const Footer = () => {
  return (
    <footer
      className="bg-gradient-to-r from-orange-400 to-white text-white py-10"
    >
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 grid-cols-1 gap-8">
        <div>
          <img
            src={companyLogo}
            alt="Company Logo"
            className="h-12 mb-4"
          />
          <p className="text-sm text-gray-800">
          Empowering innovation with cutting-edge software solutions for businesses and startups.
          </p>
          <div className="mt-4">
            <p className="flex items-center text-gray-800">
              <Phone className="text-orange-700 mr-2" /> +91 9952950535
            </p>
            <p className="flex items-center text-gray-800 mt-2">
              <Email className="text-orange-700 mr-2" /> hr@protechsoftindia.com
            </p>
          </div>
        </div>
        <div>
          <h3 className="text-orange-700 font-semibold mb-4">Information</h3>
          <ul className="text-gray-800 space-y-2">
            <li>About Us</li>
            <li>More Search</li>
            <li>Blog</li>
            <li>Testimonials</li>
            <li>Events</li>
          </ul>
        </div>
        <div>
          <h3 className="text-orange-700 font-semibold mb-4">Helpful Links</h3>
          <ul className="text-gray-800 space-y-2">
            <li>Services</li>
            <li>Supports</li>
            <li>Terms & Condition</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h3 className="text-orange-700 font-semibold mb-4">Contact Us</h3>
          <div className="flex items-start mb-4">
            <LocationOn className="text-orange-700 mr-2" />
            <p className="text-sm text-gray-800">
              Block 1, Core 3, 2E, Pacifica Tech Park,
              No 23, Rajiv Gandhi Salai (OMR),
              Navalur, Chennai - 600130
            </p>
          </div>

        </div>
      </div>
      <div className="mt-10 text-center">
        <div className="flex justify-center space-x-4">
          <Facebook className="text-orange-700 hover:text-orange-500 cursor-pointer" />
          <Twitter className="text-orange-700 hover:text-orange-500 cursor-pointer" />
          <Instagram className="text-orange-700 hover:text-orange-500 cursor-pointer" />
        </div>
        <p className="text-sm text-gray-800 mt-4">
          ©2024 @Protechsoft Technologies Pvt.Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

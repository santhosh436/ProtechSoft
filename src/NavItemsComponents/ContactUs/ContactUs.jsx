import React from 'react';
import { Email, Phone, LocationOn, AccessTime } from '@mui/icons-material';

const ContactUs = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8 mt-12">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white shadow-lg rounded-lg">
        
        <div className="p-8 flex-1">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Contact Us</h1>
          <p className="text-gray-600 mb-8">
            Feel free to contact us any time. We will get back to you as soon as we can!
          </p>
          <form className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Name"
                className="w-full sm:w-[430px] p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full sm:w-[430px] p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="relative">
              <textarea
                placeholder="Message"
                rows="5"
                className="w-full sm:w-[430px] p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-[430px] bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition duration-300"
            >
              SEND
            </button>
          </form>
        </div>

        
        <div className="bg-gray-800 h-auto sm:h-96 my-8 sm:my-0 w-full sm:w-[300px] text-white p-8 rounded-lg shadow-md">
          <h2 className="text-xl md:text-2xl font-bold mb-6">Get in Touch</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Email className="text-orange-500" />
              <p>hr@protechsoftindia.com</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-orange-500" />
              <p>9952950535</p>
            </div>
            <div className="flex items-center gap-4">
              <LocationOn className="text-orange-500" />
              <p>Pacifica Tech Park.</p>
            </div>
            <div className="flex items-center gap-4">
              <AccessTime className="text-orange-500" />
              <p>09:00 - 18:00</p>
            </div>
          </div>

          
          <div className="mt-8 flex items-center gap-4">
            <a href="#mmali" className="text-gray-300 hover:text-orange-500 transition duration-300">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#m" className="text-gray-300 hover:text-orange-500 transition duration-300">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#m" className="text-gray-300 hover:text-orange-500 transition duration-300">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#m" className="text-gray-300 hover:text-orange-500 transition duration-300">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

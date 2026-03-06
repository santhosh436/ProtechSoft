import React from "react";
import officeImg from './GalleryImages/contactus.webp'
const Gallery = () => {
  return (
    <div className="flex justify-center items-center min-h-screen sm:mt-24 mb-10">
      <div className="relative bg-white ">
      
        <img
          src={officeImg} 
          alt="Protechsoft Office Gallery"
          className="rounded-lg w-[1100px]"
        />
      
        <div className="sm:absolute sm:top-5 sm:left-5  bg-opacity-70 p-3 mt-10 ">
          <h1 className="text-xl sm:text-3xl font-bold text-orange-400">
            Protechsoft Office
          </h1>
          <h2 className="text-2xl sm:text-5xl font-semibold text-sky-500 mt-2 sm:ml-40">GALLERY</h2>
          <p className="text-gray-500 mt-2">
            Actual pictures of Protechsoft office, you will feel nice <br />
            and love to work at all moments...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Gallery;

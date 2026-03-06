import React from 'react';
import listImage from "../KnowledgeZoneComponents/KnowledgeZoneImages/listdesign.webp";


const MeetingRooms = () => {
  const features = [
    { title: "Messaging", description: "Instant chat messaging during the conference session across web and mobile platforms." },
    { title: "Team & Group Chat", description: "Create public or private group chats for real-time conversations." },
    { title: "File Sharing", description: "Share multiple files of any type directly from your computer or mobile device." },
    { title: "Smiley Inputs", description: "Express replies using a variety of smileys." },
    { title: "Notification", description: "Receive message notifications with a counter for unread messages." },
    { title: "Save Chats", description: "Save chat history as .txt or .csv files, including shared links." },
    { title: "Audio/Video Chat", description: "Real-time audio and video chats with options to mute or adjust quality as per the network." },
    { title: "Cross-platform", description: "Real-time messaging across web, Android, and iOS applications." },
    { title: "Screen Sharing", description: "Share your entire screen, active windows, or browser tabs seamlessly during meetings." },
    { title: "Picture in Picture", description: "Display your video in a floating window while sharing your screen." },
    { title: "Live Stream", description: "Stream video conferences as live broadcasts." },
    { title: "Share Meeting", description: "Provide a sharable meeting link with optional password authentication." },
    { title: "Recording", description: "Record meetings and save them for sharing or viewing later." },
    { title: "Toggle View", description: "View all participant videos simultaneously in toggle view." },
  ];

  return (
    <div>
    <div className="container mx-auto sm:h-[96vh] p-4 mt-20 bg-white">
      
      <div className="flex items-center mb-4">
        <div className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
          07
        </div>
        <h1 className="text-3xl font-bold ml-2 text-orange-600">
          MEETING ROOMS
        </h1>
      </div>
      <h2 className="text-xl font-bold mb-5 text-gray-400">PLATFORM</h2>

      
      <p className="mb-4 text-gray-800">
        The meeting room is a powerful collaborative communication tool designed to connect individuals, teams, and groups anytime. It enables video conferencing, live streaming, recorded sessions, and content sharing for a seamless collaborative experience.
      </p>

      
      <ul className="list-none pl-0">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start mb-4">
            <img src={listImage} alt="List icon" className="w-6 h-6 mr-3" />
            <div>
              <strong className='text-orange-400'>{feature.title}:</strong> {feature.description}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
};

export default MeetingRooms;

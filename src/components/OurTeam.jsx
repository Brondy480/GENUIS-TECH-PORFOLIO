import React from 'react'
import { FaLinkedin, FaTwitter, FaGithub, FaDribbble } from "react-icons/fa";
import ceo from '../assets/ceo.jpg'
import marketer from '../assets/marketer.jpg'
import developer from "../assets/developer.jpg"
import developer2 from "../assets/developer2.jpg"

const OurTeam = () => {

  const teamMembers = [
  {
    name: "Blessing",
    title: "CEO & Founder",
    description:
      "Visionary leader with 10+ years of experience in tech innovation and digital transformation.",
    img: ceo,
    socials: { linkedin: "#", twitter: "#", github: "#" },
  },
  {
    name: "Sarah Chen",
    title: "CTO",
    description:
      "Expert in full-stack development and system architecture with a passion for cutting-edge technology.",
    img: marketer,
    socials: { linkedin: "#", twitter: "#", github: "#" },
  },
  {
    name: "David Rodriguez",
    title: "Lead Designer",
    description:
      "Creative designer specializing in user experience and brand identity with award-winning portfolio.",
    img: developer,
    socials: { linkedin: "#", twitter: "#", dribbble: "#" },
  },
  {
    name: "Emily Watson",
    title: "Project Manager",
    description:
      "Experienced project manager ensuring seamless delivery and client satisfaction across all projects.",
    img: developer2,
    socials: { linkedin: "#", twitter: "#" },
  },
];

   return (
    <section className="py-16 bg-white text-center">
      {/* Title */}
      <h2 className="text-4xl font-bold mb-4">
        Meet Our{" "}
        <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-orange-400 text-transparent bg-clip-text">
          Expert Team
        </span>
      </h2>
      <p className="text-gray-600 max-w-3xl mx-auto mb-12">
        Our diverse team of passionate professionals brings together years of
        experience in technology, design, and innovation to deliver exceptional
        results.
      </p>

      {/* Team Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-8 transition-transform hover:-translate-y-2"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
            />
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-blue-600 font-medium mb-3">{member.title}</p>
            <p className="text-gray-600 text-sm mb-6">{member.description}</p>

            {/* Social Links */}
            <div className="flex justify-center space-x-4">
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  className="p-3 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition"
                >
                  <FaLinkedin />
                </a>
              )}
              {member.socials.twitter && (
                <a
                  href={member.socials.twitter}
                  className="p-3 bg-gray-100 rounded-full hover:bg-sky-500 hover:text-white transition"
                >
                  <FaTwitter />
                </a>
              )}
              {member.socials.github && (
                <a
                  href={member.socials.github}
                  className="p-3 bg-gray-100 rounded-full hover:bg-gray-800 hover:text-white transition"
                >
                  <FaGithub />
                </a>
              )}
              {member.socials.dribbble && (
                <a
                  href={member.socials.dribbble}
                  className="p-3 bg-gray-100 rounded-full hover:bg-pink-500 hover:text-white transition"
                >
                  <FaDribbble />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurTeam

import React from "react";
import { FaHandsHelping, FaUserMd, FaCheckCircle } from "react-icons/fa";

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 px-4 sm:px-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] text-[#121715] font-['Lexend','Noto_Sans']">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 tracking-tight">About Us</h1>
        <p className="text-lg sm:text-xl mb-10 leading-relaxed font-light">
          Welcome to <span className="font-bold">Pet Care Clinic</span> — your trusted partner in keeping your furry friends happy and healthy.
        </p>

        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-10 text-left space-y-8 border border-[#dde4e1]">
          <section>
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2 text-[#121715]">
              <FaHandsHelping className="text-[#2ba579]" /> Our Mission
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#688277]">
              We aim to provide exceptional veterinary services with compassion, integrity, and respect. Our team is dedicated to the well-being of all pets and to building lasting relationships with their families.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2 text-[#121715]">
              <FaUserMd className="text-[#2ba579]" /> Who We Are
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#688277]">
              Our clinic is run by experienced veterinarians and passionate animal lovers. With modern facilities and a love for animals, we offer both routine and emergency services in a welcoming environment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2 text-[#121715]">
              <FaCheckCircle className="text-[#2ba579]" /> Why Choose Us?
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-base sm:text-lg text-[#688277]">
              <li>Experienced and caring veterinary professionals</li>
              <li>Modern equipment and clean facilities</li>
              <li>Personalized care for every pet</li>
              <li>Emergency services available</li>
              <li>Affordable pricing</li>
            </ul>
          </section>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] rounded-full px-6 h-12 text-base font-bold flex items-center justify-center w-full sm:w-auto shadow-md transition">
              Register as User
            </button>
            <button className="bg-[#e5efeb] hover:bg-[#b9e7d1] text-[#4a3b00] rounded-full px-6 h-12 text-base font-bold flex items-center justify-center w-full sm:w-auto shadow-md transition">
              Register as Doctor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

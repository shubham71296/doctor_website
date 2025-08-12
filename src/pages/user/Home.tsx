import { useState } from "react";
import BannerImg from "../../assets/banner-img.png";
import MaleDoctor from "../../assets/male-doctor.png";
import FemaleDoctor from "../../assets/female-doctor.png";
import { FaStethoscope, FaSyringe, FaRegHeart } from "react-icons/fa";
import { PiBandaidsBold } from "react-icons/pi";

const chips = ["Dogs", "Cats", "Birds", "Reptiles"];

const Home = () => {
  const [activeChip, setActiveChip] = useState("Dogs");

  return (
    // <div className="min-h-screen font-['Lexend','Noto_Sans',sans-serif] bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3]">
    <section id="home">
    <div className="min-h-screen font-['Lexend','Noto_Sans',sans-serif]">
      <div className="flex flex-col min-h-screen">
        {/* <Navbar /> */}

        <div className="flex flex-1 justify-center px-4 sm:px-8 md:px-20 py-5">
          <div className="flex flex-col flex-1 max-w-[960px] w-full">
            <div
              className="flex flex-col items-center justify-center gap-4 sm:gap-6 min-h-[320px] sm:min-h-[400px] md:min-h-[480px] bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-8 py-10 text-center rounded-xl"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.6)),url(${BannerImg})`,
              }}
            >
              <h1 className="text-white text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                Your Pet's Health is Our Priority
              </h1>
              <h2 className="text-white text-sm sm:text-base md:text-lg font-light max-w-lg sm:max-w-xl">
                Providing compassionate and comprehensive care for your furry,
                scaly, and feathered family members.
              </h2>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-4 w-full max-w-md justify-center">
                <button className="bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] rounded-full px-6 h-12 text-base font-bold flex items-center justify-center w-full sm:w-auto shadow-md transition">
                  <span>Register as User</span>
                </button>
                <button className="bg-[#e5efeb] hover:bg-[#b9e7d1] text-[#4a3b00] rounded-full px-6 h-12 text-base font-bold flex items-center justify-center w-full sm:w-auto shadow-md transition">
                  <span>Register as Doctor</span>
                </button>
              </div>
            </div>

            <div className="text-[#121715] text-xl font-bold tracking-tight px-4 pt-8 pb-3">
              Select Pet Category
            </div>

            <div className="">
              <div className="flex gap-3 sm:gap-4 px-4 overflow-x-auto scrollbar-hide">
                {chips.map((chip) => (
                  <div
                    key={chip}
                    onClick={() => setActiveChip(chip)}
                    className={`px-4 py-2 rounded-full border transition cursor-pointer whitespace-nowrap text-sm sm:text-base font-medium
                    ${
                      activeChip === chip
                        ? "bg-[#afe8cf] text-black border-[#afe8cf]"
                        : "bg-white text-[#121715] border-[#dde4e1] hover:bg-[#abefd6]"
                    }
                  `}
                  >
                    {chip}
                  </div>
                ))}
              </div>
            </div>

            <section id="home-services">
              <div className="text-[#121715] text-xl font-bold tracking-tight px-4 pt-8 pb-3">
                Our Services
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 px-4">
                {[
                  {
                    icon: <FaStethoscope size={20} />,
                    title: "Routine Check-ups",
                  },
                  { icon: <FaSyringe size={20} />, title: "Vaccinations" },
                  {
                    icon: <PiBandaidsBold size={20} />,
                    title: "Emergency Care",
                  },
                  {
                    icon: <FaRegHeart size={20} />,
                    title: "Specialized Treatments",
                  },
                ].map((service) => (
                  <div
                    key={service.title}
                    className="flex items-center space-x-4 border border-[#dde4e1] bg-white rounded-xl p-5 shadow hover:shadow-lg hover:-translate-y-1 transition"
                  >
                    <div className="text-[#2ba579]">{service.icon}</div>
                    <h3 className="text-[#121715] text-sm font-semibold">
                      {service.title}
                    </h3>
                  </div>
                ))}
              </div>
            </section>

            <div className="text-[#121715] text-xl font-bold tracking-tight px-4 pt-8 pb-3">
              List of Doctors
            </div>
            <section className="px-4">
              <div className="flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 gap-6 overflow-x-auto sm:overflow-visible scrollbar-hide">
                {[
                  {
                    name: "Dr. John Smith",
                    title:
                      "Expert in exotic pet care with 12 years of hands-on experience.",
                    image: MaleDoctor,
                  },
                  {
                    name: "Dr. Emily Watson",
                    title:
                      "Compassionate vet specializing in small animal surgery.",
                    image: FemaleDoctor,
                  },
                  {
                    name: "Dr. Remo Watson",
                    title:
                      "Avian specialist focused on exotic birds’ health & wellness.",
                    image: MaleDoctor,
                  },
                  {
                    name: "Dr. Jacky Smith",
                    title:
                      "Expert in exotic pet care with 12 years of hands-on experience.",
                    image: FemaleDoctor,
                  },
                ].map((member) => (
                  <div
                    key={member.name}
                    className="flex flex-col items-center border border-[#dde4e1] bg-white rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition min-w-[200px] sm:min-w-0 p-4"
                  >
                    <div className="flex justify-center items-center mb-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] rounded-full object-cover ring-4 ring-white shadow-md"
                      />
                    </div>
                    <div className="flex flex-col flex-1 justify-between gap-2 text-center">
                      <p className="text-[#121715] text-base sm:text-lg font-semibold">
                        {member.name}
                      </p>
                      <p className="text-[#688277] text-xs sm:text-sm">
                        {member.title}
                      </p>
                      <button className="bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] rounded-full px-4 h-9 text-sm font-semibold flex items-center justify-center mt-2 transition">
                        Book Appointment
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Home;

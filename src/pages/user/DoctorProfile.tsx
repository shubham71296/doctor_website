import { FiMapPin, FiBriefcase, FiStar } from "react-icons/fi";
import FemaleDoctor from "../../assets/female-doctor.png";

const DoctorProfile = () => {
  const doctor = {
    name: "Dr. Emily Watson",
    speciality: "Dermatologist",
    location: "California, USA",
    experience: "10+ years",
    qualifications: "MBBS, MD (Dermatology)",
    bio: `Dr. Emily Watson is a board-certified dermatologist dedicated to helping patients achieve healthy and beautiful skin. With over 10 years of clinical experience, she specializes in treating a wide range of skin conditions using the latest technologies and compassionate care.`,
    avatar: FemaleDoctor,
    reviews: [
      {
        id: 1,
        name: "John Doe",
        rating: 5,
        comment: "Dr. Watson was extremely attentive and kind. Highly recommend!",
      },
      {
        id: 2,
        name: "Jane Smith",
        rating: 4,
        comment: "Great experience! Explained everything clearly.",
      },
    ],
  };

  return (
    <div
      className="min-h-screen px-4 py-10 font-['Lexend','Noto_Sans',sans-serif]"
      style={{
        background: "linear-gradient(135deg, #f8fcfb, #f4faff)",
      }}
    >
      <div className="max-w-5xl mx-auto bg-white border border-[#dde4e1] rounded-3xl p-6 sm:p-10 shadow-xl">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={doctor.avatar}
            alt={doctor.name}
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover ring-4 ring-white shadow-md"
          />
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-[#121715]">
              {doctor.name}
            </h1>
            <p className="text-[#688277] text-sm mt-1">{doctor.speciality}</p>
            <div className="mt-3 flex items-center gap-2 text-[#2ba579] font-medium text-sm justify-center md:justify-start">
              <FiMapPin />
              <span>{doctor.location}</span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-[#2ba579] font-medium text-sm justify-center md:justify-start">
              <FiBriefcase />
              <span>{doctor.experience}</span>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-[#121715] mb-2">
            About Dr. {doctor.name.split(" ")[1]}
          </h2>
          <p className="text-[#688277] text-sm leading-relaxed">{doctor.bio}</p>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-[#121715] mb-2">
            Qualifications
          </h3>
          <p className="text-sm text-[#688277]">{doctor.qualifications}</p>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-[#121715] mb-4">
            Patient Reviews
          </h3>
          <div className="space-y-4">
            {doctor.reviews.map((review) => (
              <div
                key={review.id}
                className="bg-[#f8fcfb] border border-[#dde4e1] p-4 rounded-xl shadow-sm"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-[#121715]">
                    {review.name}
                  </p>
                  <div className="flex items-center text-[#facc15]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <FiStar key={i} className="w-4 h-4" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#688277]">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <button className="bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] font-semibold px-6 py-3 rounded-full shadow-md text-sm sm:text-base transition">
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;

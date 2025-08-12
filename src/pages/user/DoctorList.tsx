import MaleDoctor from "../../assets/male-doctor.png";
import FemaleDoctor from "../../assets/female-doctor.png";

const DoctorList = () => {
  const doctors = [
    {
      id: "1",
      name: "Dr. James Bond",
      speciality: "Cardiologist",
      location: "New York, USA",
      avatar: MaleDoctor,
    },
    {
      id: "2",
      name: "Dr. Emily Watson",
      speciality: "Dermatologist",
      location: "California, USA",
      avatar: FemaleDoctor,
    },
    {
      id: "3",
      name: "Dr. Robert Lang",
      speciality: "Pediatrician",
      location: "Texas, USA",
      avatar: MaleDoctor,
    },
    {
      id: "4",
      name: "Dr. Sarah Miles",
      speciality: "Veterinarian",
      location: "Florida, USA",
      avatar: FemaleDoctor,
    },
    {
      id: "5",
      name: "Dr. Aiden Young",
      speciality: "Neurologist",
      location: "Illinois, USA",
      avatar: MaleDoctor,
    },
    {
      id: "6",
      name: "Dr. Lisa Ray",
      speciality: "Oncologist",
      location: "Washington, USA",
      avatar: FemaleDoctor,
    },
  ];

  return (
    <div className="min-h-screen font-['Lexend','Noto_Sans',sans-serif] px-4 py-10"
      style={{
        background: "linear-gradient(135deg, #f8fcfb, #f4faff)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#121715] tracking-tight">
            Meet Our Expert Doctors
          </h1>
          <p className="text-[#688277] text-base sm:text-lg max-w-2xl mx-auto mt-4">
            Our experienced and compassionate professionals are here to provide
            your pets with top-quality medical care, ensuring they stay happy
            and healthy.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white border border-[#dde4e1] rounded-2xl p-6 shadow hover:shadow-lg hover:-translate-y-1 transform transition-all flex flex-col items-center text-center"
            >
              <img
                src={doc.avatar}
                alt={doc.name}
                className="w-24 h-24 rounded-full object-cover shadow-md border-4 border-white mb-4"
              />
              <h2 className="text-xl font-bold text-[#121715] mb-1">
                {doc.name}
              </h2>
              <p className="text-sm text-[#688277] mb-1 font-medium">
                {doc.speciality}
              </p>
              <p className="text-sm text-[#688277]">{doc.location}</p>
              <button
                onClick={() => alert(`Book appointment with ${doc.name}`)}
                className="mt-5 w-full py-2.5 bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] font-semibold text-sm rounded-full transition-all shadow"
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default DoctorList;

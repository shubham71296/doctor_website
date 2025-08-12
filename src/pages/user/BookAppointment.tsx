import React, { useState } from "react";
import {
  MdPerson,
  MdCalendarToday,
  MdPets,
  MdAccessTime,
  MdMedicalServices,
} from "react-icons/md";
import Button from "../../components/ui/Button";

const BookAppointment = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [petName, setPetName] = useState("");
  const [species, setSpecies] = useState("");
  const [service, setService] = useState("");
  const [veterinarian, setVeterinarian] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
  };

  const inputGroupClass = "grid grid-cols-1 sm:grid-cols-2 gap-6";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-4xl bg-white border border-[#d6ede7] p-6 sm:p-10 rounded-3xl shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121715] text-center mb-8">
          Book an Appointment
        </h1>

        <form onSubmit={handleBook} className="space-y-10">
          <div className={inputGroupClass}>
            <div>
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">Select Service</label>
              <div className="relative">
                <MdMedicalServices className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                >
                  <option>Select Service</option>
                  <option>General Checkup</option>
                  <option>Vaccination</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">Select Veterinarian</label>
              <div className="relative">
                <MdPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                <select
                  value={veterinarian}
                  onChange={(e) => setVeterinarian(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                >
                  <option>Select Veterinarian</option>
                  <option>Dr. Smith</option>
                  <option>Dr. Jones</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">Select Date</label>
              <div className="relative">
                <MdCalendarToday className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">Select Time</label>
              <div className="relative">
                <MdAccessTime className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#121715] mb-2 flex items-center gap-2">
              <MdPets className="text-[#9bb6ab]" size={24} />
              Pet Information
            </h2>
            <hr className="border-t-2 border-[#afe8cf] mb-6" />

            <div className={inputGroupClass}>
              <div>
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Pet Name</label>
                <div className="relative">
                  <MdPets className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <input
                    type="text"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Enter Pet Name"
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Species</label>
                <div className="relative">
                  <MdPets className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value)}
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  >
                    <option>Select Species</option>
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Rabbit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Breed</label>
                <div className="relative">
                  <MdPets className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <input
                    type="text"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    placeholder="Enter Breed"
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Age (in years)</label>
                <div className="relative">
                  <MdCalendarToday className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <input
                    type="number"
                    min={0}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter Age"
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">Medical History</label>
              <div className="relative">
                <MdMedicalServices className="absolute left-3 top-3 text-[#9bb6ab]" size={20} />
                <textarea
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Describe any medical conditions..."
                  rows={4}
                  className="w-full pl-10 pr-4 pt-3 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#121715] mb-2 flex items-center gap-2">
              <MdPerson className="text-[#9bb6ab]" size={24} />
              Owner Information
            </h2>
            <hr className="border-t-2 border-[#afe8cf] mb-6" />

            <div className={inputGroupClass}>
              <div>
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Owner Name</label>
                <div className="relative">
                  <MdPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Enter Owner Name"
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Phone Number</label>
                <div className="relative">
                  <MdAccessTime className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <input
                    type="tel"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    placeholder="Enter Phone Number"
                    pattern="[0-9]{10}"
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">Email Address</label>
                <div className="relative">
                  <MdMedicalServices className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]" size={20} />
                  <input
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder="Enter Email"
                    required
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <Button variant="primary" fullWidth={true}>
              Confirm Appointment
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;

import { FaUserMd } from 'react-icons/fa';

const AllDoctorsList = () => {
  return (
    <section className="px-4 md:px-0">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#afe8cf] text-[#121715] text-xl shadow">
          <FaUserMd />
        </span>
        <h2 className="text-2xl font-bold">All doctors</h2>
      </div>
    </section>
  );
};

export default AllDoctorsList;

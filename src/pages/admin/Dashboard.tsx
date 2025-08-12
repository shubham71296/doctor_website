import { MdVerified, MdLocalHospital, MdPendingActions } from "react-icons/md";
import { FaUserMd } from "react-icons/fa";
import { HiUsers, HiUserRemove, HiUserAdd } from "react-icons/hi";

const metrics = [
  {
    title: "Total Active Users",
    value: "1,500",
    icon: <HiUsers size={20} />,
    //color: "text-blue-600",
  },
  {
    title: "Unverified Doctors",
    value: "5",
    icon: <HiUserRemove size={20} />,
    //color: "text-red-600",
  },
  {
    title: "Verified Doctors",
    value: "20",
    icon: <MdVerified size={20} />,
    //color: "text-green-600",
  },
  {
    title: "New Users (Last Month)",
    value: "120",
    icon: <HiUserAdd size={20} />,
    //color: "text-purple-600",
  },
  {
    title: "New Doctors (Last Month)",
    value: "8",
    icon: <MdLocalHospital size={20} />,
    //color: "text-yellow-600",
  },
];

const Dashboard = () => {
  return (
    <section className="px-4 md:px-0">
      {/* Metrics Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#afe8cf] text-[#121715] text-xl shadow">
          <MdLocalHospital />
        </span>
        <h2 className="text-2xl font-bold">Key Metrics</h2>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {metrics.map((metric) => (
          <div
            key={metric.title}
            className="flex flex-col border border-[#dde4e1] bg-white rounded-2xl p-4 md:p-5 lg:p-6 shadow transition hover:shadow-lg hover:-translate-y-1"
          >
            <div className="flex flex-row lg:flex-col lg:items-center lg:space-x-0 lg:space-y-2 items-center space-x-4">
              <div className={`p-3 rounded-full bg-gray-100 text-[#2ba579]`}>
                {metric.icon}
              </div>
              <div className="flex flex-col text-left lg:text-center">
                <span className="text-gray-500 text-xs">{metric.title}</span>
                <span className="font-bold text-lg lg:text-xl text-[#1f694e]">
                  {metric.value}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Doctor Profiles Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#afe8cf] text-[#121715] text-xl shadow">
          <FaUserMd />
        </span>
        <h2 className="text-2xl font-bold">Doctor Profiles</h2>
      </div>

      {/* Doctor Profiles Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow-lg ring-1 ring-[#dde4e1]/40 border border-[#e3e8e6] mb-12">
        <table className="min-w-full text-left">
          <thead className="border-b border-[#dde4e1]">
            <tr>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Doctor Name
              </th>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Specialization
              </th>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Availability
              </th>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Rating
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Dr. Michael Green", "General Practice", "Available", "4.8"],
              ["Dr. Olivia White", "Surgery", "Available", "4.9"],
              ["Dr. Ethan Harris", "Dermatology", "Available", "4.7"],
              ["Dr. Sophia Miller", "Cardiology", "Unavailable", "4.6"],
            ].map(([name, spec, avail, rating], idx) => (
              <tr key={idx} className="">
                <td className="px-4 md:px-6 py-4 text-sm font-medium">
                  {name}
                </td>
                <td className="px-4 md:px-6 py-4 text-sm text-[#2ba579] font-semibold">
                  {spec}
                </td>
                <td className="px-4 md:px-6 py-4 text-sm">
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-xs font-bold shadow ${
                      avail === "Available"
                        ? "bg-[#afe8cf] text-[#121715]"
                        : "bg-red-300 text-[#121715]"
                    }`}
                  >
                    {avail}
                  </span>
                </td>
                <td className="px-4 md:px-6 py-4 text-sm text-[#688277] font-semibold">
                  {rating}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pending Doctors Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#afe8cf] text-[#121715] text-xl shadow">
          <MdPendingActions />
        </span>
        <h2 className="text-2xl font-bold">Pending Doctor Verifications</h2>
      </div>

      {/* Pending Doctors Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow-lg ring-1 ring-[#dde4e1]/40 border border-[#e3e8e6]">
        <table className="min-w-full text-left">
          <thead className="border-b border-[#dde4e1]">
            <tr>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Doctor Name
              </th>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Specialization
              </th>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Application Date
              </th>
              <th className="px-4 md:px-6 py-4 text-xs font-semibold text-[#688277] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Dr. Michael Green",
                "General Practice",
                "2024-01-15",
                "Approve",
              ],
              ["Dr. Olivia White", "Surgery", "2024-02-12", "Reject"],
              ["Dr. Ethan Harris", "Dermatology", "2024-03-05", "Pending"],
              ["Dr. Sophia Miller", "Cardiology", "2024-04-22", "Pending"],
            ].map(([name, spec, date, action], idx) => (
              <tr key={idx} className="">
                <td className="px-4 md:px-6 py-4 text-sm font-medium">
                  {name}
                </td>
                <td className="px-4 md:px-6 py-4 text-sm text-[#2ba579] font-semibold">
                  {spec}
                </td>
                <td className="px-4 md:px-6 py-4 text-sm">{date}</td>
                <td className="px-4 md:px-6 py-4 text-sm">
                  <button
                    className={`px-4 py-1 rounded-full text-xs font-bold shadow ${
                      action === "Approve"
                        ? "bg-[#afe8cf] text-[#121715]"
                        : action === "Reject"
                        ? "bg-red-300 text-[#121715]"
                        : "bg-yellow-300 text-[#121715]"
                    }`}
                  >
                    {action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Dashboard;

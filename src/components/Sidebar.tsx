import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdPeople, MdLocalHospital, MdEventNote } from 'react-icons/md';

const navLinks = [
  { label: 'Dashboard', to: '/admin', icon: <MdDashboard className="h-5 w-5 mr-3" />, end: true },
  { label: 'Users', to: '/admin/users', icon: <MdPeople className="h-5 w-5 mr-3" /> },
  { label: 'Doctors', to: '/admin/alldoctorslist', icon: <MdLocalHospital className="h-5 w-5 mr-3" /> },
  { label: 'Appointments', to: '/admin/appointments', icon: <MdEventNote className="h-5 w-5 mr-3" /> },
];

const Sidebar: React.FC<{ open: boolean; onClose: () => void }> = React.memo(({ open, onClose }) => {
  const user = {
    name: 'admin',
    email: 'admin@gmail.com'
  };

  return (
    <>
      <aside
        className={`h-screen fixed inset-y-0 left-0 z-30 w-64 bg-white text-[#121715] font-['Lexend','Noto_Sans',sans-serif] transform transition-transform duration-200 ease-in-out shadow-xl overflow-hidden lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:block`}
        aria-label="Sidebar"
      >
        <div className="flex items-center gap-3 py-4 px-6">
          <span className="inline-block w-4 h-4 text-black">
            <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="font-extrabold text-lg tracking-wide text-[#121715]">Admin Panel</span>
        </div>

        <nav className="mt-6 flex flex-col gap-1 px-4 pb-24 pt-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              onClick={onClose}
              tabIndex={0}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-xl transition-all duration-200 ease-in-out
                ${
                  isActive
                    ? 'bg-gradient-to-r from-[#afe8cf] to-[#91d6b6] text-[#121715] font-semibold shadow'
                    : 'text-[#688277] hover:bg-[#f0f4f2] hover:text-[#121715]'
                }`
              }
            >
              {link.icon}
              <span className="text-sm">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-r from-[#afe8cf] to-[#91d6b6] py-4 px-6 border-t border-[#dde4e1] text-[#121715] text-sm truncate">
            <span title={user.email}>{user.email}</span>
          </div>
        )}
      </aside>

      {open && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-20 lg:hidden"
          onClick={onClose}
          aria-label="Close sidebar overlay"
          tabIndex={0}
        ></div>
      )}
    </>
  );
});

export default Sidebar;

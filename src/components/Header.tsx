import React, { useState, useRef, useEffect } from 'react';
import { MdNotifications } from 'react-icons/md';

const Header: React.FC<{ onSidebarToggle: () => void }> = React.memo(
  ({ onSidebarToggle }) => {
    const user = {
      name: 'admin',
      email: 'admin@gmail.com'
    };

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setDropdownOpen(false);
        }
      }
      if (dropdownOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      } else {
        document.removeEventListener('mousedown', handleClickOutside);
      }
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [dropdownOpen]);

    return (
      <header className="flex items-center py-3 bg-white  px-4 md:px-8 border-b border-[#dde4e1] shadow sticky top-0 z-10 font-['Lexend','Noto_Sans',sans-serif] text-[#121715]">
        <button
          className="lg:hidden mr-4 text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#91d6b6] rounded"
          onClick={onSidebarToggle}
          aria-label="Open sidebar"
          tabIndex={0}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        

        <div className="flex items-center gap-4 ml-auto">
          <button className="relative p-2 rounded-full hover:bg-[#afe8cf]/50 transition focus:outline-none focus:ring-2 focus:ring-[#afe8cf]">
            <MdNotifications className="h-6 w-6 text-[#121715]" />
            <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          <div className="flex items-center gap-2">
            {user && (
              <span className="font-semibold text-[#121715] text-sm truncate max-w-[120px]" title={user.name || user.email}>
                {user.name || user.email}
              </span>
            )}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((open) => !open)}
                className="h-9 w-9 rounded-full border-2 border-[#afe8cf] hover:border-[#91d6b6] transition cursor-pointer bg-[#afe8cf] text-[#121715] flex items-center justify-center font-bold"
                title="Profile"
              >
                A
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg py-2 z-50 border border-[#dde4e1] animate-fade-in">
                  <button
                    className="block w-full text-left px-4 py-2 text-[#121715] hover:bg-[#afe8cf]/20"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Profile
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 text-[#121715] hover:bg-[#afe8cf]/20"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Settings
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  }
);

export default Header;

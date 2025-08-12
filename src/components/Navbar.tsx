import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export type MenuItemProp = {
  id: string;
  label: string;
  type: "scroll" | "route";
};

interface NavbarProps {
  menuItems: MenuItemProp[];
}

const Navbar: React.FC<NavbarProps> = ({ menuItems }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (item: MenuItemProp) => {
    const isHome = location.pathname === "/user";
    if (item.type === "scroll") {
      if (isHome) {
        scrollToSection(item.id);
      } else {
        navigate("/user", { state: { scrollToId: item.id } });
        setIsOpen(false);
        setActiveTab(item.id);
      }
    } else {
      navigate(item.id);
      setIsOpen(false);
      setActiveTab(null);
    }
  };

  useEffect(() => {
    if (location.pathname === "/user" && location.state?.scrollToId) {
      const id = location.state.scrollToId;
      setTimeout(() => {
        scrollToSection(id);
      }, 100);
    }
  }, [location]);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -80;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false); 
      setActiveTab(id); 
    }
  };

  return (
    <div className="z-50">
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between border-b border-[#f1f4f2] px-4 sm:px-10 py-3 bg-white bg-opacity-90 backdrop-blur whitespace-nowrap">
        <div className="flex items-center gap-2 text-[#121715]">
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
          <h2 className="text-lg font-bold tracking-tight ml-1 sm:ml-2">
            Pet Care Clinic
          </h2>
        </div>

        <nav className="hidden md:flex items-center gap-9 ml-auto">
          {menuItems.map((item) => {
            console.log("item",item)
            const isActive =
              item.type === "scroll"
                ? activeTab === item.id
                : location.pathname === item.id;

            const baseClass = "text-sm font-medium transition cursor-pointer";
            const activeClass = "text-[#afe8cf]";
            const inactiveClass = "text-[#121715] hover:text-[#afe8cf]";

            const className = `${baseClass} ${
              isActive ? activeClass : inactiveClass
            }`;

            return item.type === "scroll" ? (
              <span
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={className}
              >
                {item.label}
              </span>
            ) : (
              <Link
                key={item.id}
                to={item.id}
                onClick={() => {
                  setIsOpen(false);
                  setActiveTab(null);
                }}
                className={className}
              >
                {item.label}
              </Link>
            );
          })}
          <button className="ml-8 bg-[#afe8cf] text-[#121715] rounded-full px-4 h-10 text-sm font-bold flex items-center justify-center min-w-[84px]">
            Login
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden ml-auto">
          <button
            aria-label="Toggle Menu"
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6 text-[#121715]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {isOpen && (
        <div className="fixed top-[60px] left-0 w-full bg-white border-t border-[#f1f4f2] shadow-md md:hidden">
          <div className="flex flex-col px-4 py-4 gap-4">
            {menuItems.map((item) => {
              const isActive =
                item.type === "scroll"
                  ? activeTab === item.id
                  : location.pathname === item.id;

              const baseClass =
                "text-base font-medium transition cursor-pointer";
              const activeClass = "text-[#afe8cf]";
              const inactiveClass = "text-[#121715] hover:text-[#afe8cf]";
              const className = `${baseClass} ${
                isActive ? activeClass : inactiveClass
              }`;

              return item.type === "scroll" ? (
                <span
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={className}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  key={item.id}
                  to={item.id}
                  onClick={() => {
                    setIsOpen(false);
                    setActiveTab(null); 
                  }}
                  className={className}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              className="bg-[#afe8cf] text-[#121715] rounded-full px-4 h-10 text-sm font-bold flex items-center justify-center mt-2 min-w-[84px]"
              onClick={() => setIsOpen(false)}
            >
              Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;

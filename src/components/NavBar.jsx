import {
  GlobeEuropeAfricaIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { useRef, useState } from "react";
import coinbaseLogo from "../assets/coinbaseLogoNavigation-4.svg";
import BusinessDropDown from "./navBarSections/BusinessDropDown";
import CompanyDropdown from "./navBarSections/CompanyDropdown";
import DeveloperDropDown from "./navBarSections/DeveloperDropDown";
import IndividualsDropdown from "./navBarSections/IndividualsDropdown";
import InstitutionsDropdown from "./navBarSections/InstitutionsDropdown";

const NavBar = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);

  const navSections = [
    { name: "Cryptocurrencies", component: null },
    { name: "Individuals", component: <IndividualsDropdown /> },
    { name: "Business", component: <BusinessDropDown /> },
    { name: "Institutions", component: <InstitutionsDropdown /> },
    { name: "Developers", component: <DeveloperDropDown /> },
    { name: "Company", component: <CompanyDropdown /> },
  ];

  const handleMouseEnter = (name) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveItem(name);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setActiveItem(null), 100);
  };

  const activeComponent = navSections.find(
    (s) => s.name === activeItem,
  )?.component;

  return (
    <>
      {activeComponent && (
        <div className="fixed left-0 right-0 top-17 bottom-0 z-40 backdrop-blur-sm bg-black/20" />
      )}

      {activeComponent && (
        <nav
          aria-label="Dropdown menu"
          className="fixed left-0 right-0 top-17 z-50"
          onMouseEnter={() => {
            if (closeTimer.current) clearTimeout(closeTimer.current);
          }}
          onMouseLeave={handleMouseLeave}
        >
          {activeComponent}
        </nav>
      )}

      <nav className="flex items-center h-17 border-b border-gray-300 relative z-50 container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center">
            <img
              src={coinbaseLogo}
              alt="Coinbase Logo"
              title="Coinbase Logo"
              width={44}
            />
            <button
              className="md:hidden ml-4"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>

          <ul
            className="hidden md:flex flex-row gap-8 font-[601] font-sans text-1.5xl"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
          >
            {navSections.map((item) => (
              <li
                key={item.name}
                className="relative cursor-pointer px-3 py-3 hover:bg-gray-100 transition-all duration-200 rounded-full"
                onMouseEnter={() => handleMouseEnter(item.name)}
                onMouseLeave={handleMouseLeave}
              >
                {item.name}
              </li>
            ))}
          </ul>

          <div className="hidden md:flex flex-row gap-2 items-center">
            <MagnifyingGlassIcon className="w-10 h-10 bg-gray-200 rounded-full p-2.5" />
            <GlobeEuropeAfricaIcon className="w-10 h-10 bg-gray-200 rounded-full p-2" />
            <button
              type="button"
              className="py-2 px-4 font-bold rounded-full hover:bg-gray-100 transition-colors"
            >
              Sign In
            </button>
            <button
              type="button"
              className="bg-[#005cff] text-white font-bold py-2 px-4 rounded-full hover:bg-blue-700 transition-colors"
            >
              Sign Up
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden mt-2 w-full bg-white shadow-lg">
            <ul className="flex flex-col gap-2 px-4 py-4">
              {navSections.map((item) => (
                <li
                  key={item.name}
                  className="py-2 px-2 rounded hover:bg-gray-100"
                >
                  {item.name}
                </li>
              ))}
              <li className="flex gap-2 mt-2">
                <MagnifyingGlassIcon className="w-6 h-6" />
                Search
              </li>
              <li className="flex gap-2">
                <GlobeEuropeAfricaIcon className="w-6 h-6" />
                Language
              </li>
              <li className="mt-2">
                <button className="w-full py-2 rounded-full mb-2">
                  Sign In
                </button>
                <button className="w-full bg-[#005cff] text-white py-2 rounded-full">
                  Sign Up
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default NavBar;

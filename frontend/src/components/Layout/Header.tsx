import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import Logo from "../../assets/image/navbar/logo.svg";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/#", label: "Home", scrollTo: "Home" },    
    { path: "/#", label: "Why choose", scrollTo: "Whychoose" },
    { path: "/#", label: "How to get", scrollTo: "Howtoget" },
    { path: "/#", label: "FAQ", scrollTo: "FAQ" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
  className={`bg-white py-4 z-50 transition-all duration-300 fixed w-full border-b [border-bottom:1px_solid_rgba(9,59,22,0.15)] ${
    isSticky
      ? "sticky top-0 lg:backdrop-blur-sm backdrop-blur-none shadow-sm  border-b [border-bottom:1px_solid_rgba(9,59,22,0.15)]"
      : ""
  }`}
>
      <div className="container-fluid mx-auto xl:px-20 px-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/home" className="flex items-center space-x-3">
            <img
              src={Logo}
              alt="Logo"
              className={`transition-all duration-300 ${
                isSticky ? "w-16" : "w-18"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) =>
              item.scrollTo ? (
                <button
                  key={item.label}
                  className={`text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? "text-green-950"
                      : " hover:text-green-950"
                  }`}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setTimeout(() => {
                      const section = document.getElementById(item.scrollTo!);
                      if (section) {
                        section.scrollIntoView({ behavior: "smooth" });
                      }
                    }, 300);
                  }}
                  type="button"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? "text-green-950"
                      : " hover:text-green-950"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              to="/login"
              className="px-6 py-2 border border-[#131217] rounded-[40px] inline-flex justify-center items-center gap-2.5 hover:bg-[#093B16] hover:border-[#093B16] transition-all duration-300  text-lg font-normal hover:text-[#fff]"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-6 py-2 border border-[#093B16] rounded-[40px] inline-flex justify-center items-center gap-2.5 bg-[#093B16] hover:bg-[#fff] hover:border-[#131217] transition-all duration-300  text-lg font-normal text-[#fff] hover:text-[#131217]"
            >
             Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              // X icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 "
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Hamburger icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 "
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <div>
          {/* Backdrop */}
          <div
            className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${
              isMenuOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div
            className={`fixed top-0 right-0 h-full w-72 bg-[#fff] z-50 shadow-lg transition-transform duration-300 transform ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            } lg:hidden`}
          >
            <button
              className="absolute top-4 right-4  hover:text-green-950"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <nav className="flex flex-col space-y-4 mt-16 px-6">
              {navItems.map((item) =>
                item.scrollTo ? (
                  <button
                    key={item.label}
                    className={`text-base font-medium transition-colors text-left ${
                      location.pathname === item.path
                        ? "text-green-950"
                        : "hover:text-green-950"
                    }`}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setTimeout(() => {
                        const section = document.getElementById(item.scrollTo!);
                        if (section) {
                          section.scrollIntoView({ behavior: "smooth" });
                        }
                      }, 300);
                    }}
                    type="button"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`text-base font-medium transition-colors text-left ${
                      location.pathname === item.path
                        ? "text-green-950"
                        : " hover:text-green-950"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="flex flex-col space-y-3 pt-2">
                <Link
                  to="/login"
                  className="px-6 py-2 border border-[#131217] rounded-[40px] inline-flex justify-center items-center gap-2.5 hover:bg-[#093B16] hover:border-[#093B16] transition-all duration-300  text-lg font-normal hover:text-[#fff]"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-6 py-2 border border-[#093B16] rounded-[40px] inline-flex justify-center items-center gap-2.5 bg-[#093B16] hover:bg-[#fff] hover:border-[#131217] transition-all duration-300  text-lg font-normal text-[#fff] hover:text-[#131217]"
                >
                  Sign up
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

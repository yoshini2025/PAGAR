"use client";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

import logo from "../../assets/image/inner/logo.svg";
import profile from "../../assets/image/inner/profile.png";
import notifi from "../../assets/image/inner/notifi.png";

import coin1 from "../../assets/image/inner/coin1.png";
import coin2 from "../../assets/image/inner/coin2.png";
import { RootState } from "../../app/store";
import { useSelector } from "react-redux";

export default function InnerHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const user = useSelector((state: RootState) => state.user);

  const navItems = [
    { label: "Home", to: "/", active: true },
    { label: "Buy", to: "/buy", active: false },
    { label: "Sell", to: "/sell", active: false },
    { label: "Trade", to: "/trade", active: false, badge: "Soon" },
  ];

  // Close drawer on navigation
  const handleNavClick = () => setIsMenuOpen(false);
  //   const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

   const handleLogout = (): void => {
    // Remove JWT token and user data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Optionally redirect to login or home
    window.location.href = "/login";
  };

  return (
    <>
      <header className="navbar bg-white py-0 px-4 z-50 transition-all duration-300 fixed top-0 w-full border border-[#ebebeb] lg:rounded-[12px] lg:mx-1 justify-between">
        <div className="navbar-start lg:w-[270px]  py-3 lg:border-r border-[#ebebeb]">
          <button
            data-drawer-target="logo-sidebar"
            data-drawer-toggle="logo-sidebar"
            aria-controls="logo-sidebar"
            type="button"
            className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-none me-2"
          >
            <span className="sr-only">Open sidebar</span>
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                clipRule="evenodd"
                fillRule="evenodd"
                d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
              ></path>
            </svg>
          </button>
          <div className="flex items-center">
            <NavLink to="/">
              <img
                src={logo}
                alt="Logo"
                width={50}
                height={50}
                className="rounded-lg mr-3"
              />
            </NavLink>
          </div>
        </div>

        <div className="navbar-start ms-5 hidden py-3 lg:flex">
          {/* <ul className="menu menu-horizontal px-1 gap-8">
            {navItems.map((item, index) => (
              <li key={index} className="relative">
                <NavLink
                  to={item.to}
                  className={`!text-neutral-900 text-base font-normal !bg-transparent rounded-none relative`}
                >
                  {item.label}
                </NavLink>
                {item.badge && (
                  <div className="badge bg-[#FCB716] border border-[#FCB716] badge-xs absolute -top-1 -right-2 text-neutral-900 text-[8px] font-semibold">
                    {item.badge}
                  </div>
                )}
              </li>
            ))}
          </ul> */}

          <div className="p-2 rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex justify-start items-center gap-2 me-4">
            <div className="w-[30px] h-[30px] relative overflow-hidden">
              <div>
                <img src={coin1} alt="img" className="" />
              </div>
            </div>
            <div className="inline-flex flex-col justify-center items-start">
              <div className="inline-flex justify-start items-center gap-2">
                <div className="justify-start text-neutral-900 text-sm font-normal ">
                  Account Balance
                </div>
                <div
                  className="w-4 h-4 relative cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <svg
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.58193 11.9193C3.35193 11.046 2.37859 9.91 1.82859 9.19266C1.67479 8.99465 1.59131 8.75106 1.59131 8.50033C1.59131 8.2496 1.67479 8.00601 1.82859 7.808C2.82393 6.50867 5.21193 3.83333 7.99993 3.83333C9.25059 3.83333 10.4199 4.37133 11.4199 5.08267"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M9.41999 7.09133C9.23485 6.90311 9.01428 6.75341 8.77099 6.65086C8.52771 6.54831 8.26653 6.49494 8.00252 6.49383C7.73851 6.49273 7.47689 6.54391 7.23275 6.64441C6.98862 6.74492 6.7668 6.89277 6.58009 7.07944C6.39339 7.2661 6.24548 7.48788 6.14492 7.732C6.04435 7.97611 5.99311 8.23771 5.99416 8.50172C5.9952 8.76574 6.04851 9.02693 6.151 9.27024C6.25349 9.51354 6.40314 9.73415 6.59132 9.91933"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M2.6665 13.8333L13.3332 3.16667"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M6.6665 12.9693C7.09931 13.0982 7.54827 13.1646 7.99984 13.1667C10.7878 13.1667 13.1758 10.4913 14.1712 9.192C14.3249 8.99381 14.4083 8.75006 14.4082 8.49922C14.4081 8.24838 14.3245 8.00471 14.1705 7.80667C13.8207 7.35033 13.4454 6.91408 13.0465 6.5"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.1712 7.808C14.4872 8.22133 14.4872 8.77933 14.1712 9.192C13.1758 10.4913 10.7878 13.1667 7.99984 13.1667C5.21184 13.1667 2.82384 10.4913 1.82851 9.192C1.67477 8.99409 1.59131 8.75061 1.59131 8.5C1.59131 8.24939 1.67477 8.00591 1.82851 7.808C2.82384 6.50867 5.21184 3.83333 7.99984 3.83333C10.7878 3.83333 13.1758 6.50867 14.1712 7.808Z"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M8 6.5C7.46957 6.5 6.96086 6.71071 6.58579 7.08579C6.21071 7.46086 6 7.96957 6 8.5C6 9.03043 6.21071 9.53914 6.58579 9.91421C6.96086 10.2893 7.46957 10.5 8 10.5C8.53043 10.5 9.03914 10.2893 9.41421 9.91421C9.78929 9.53914 10 9.03043 10 8.5C10 7.96957 9.78929 7.46086 9.41421 7.08579C9.03914 6.71071 8.53043 6.5 8 6.5Z"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <div className="w-20 justify-start text-neutral-900 text-base font-semibold ">
                0.000000
              </div>
            </div>
          </div>
          <div className="p-2 rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex justify-start items-center gap-2">
            <div className="w-[30px] h-[30px] relative overflow-hidden">
              <img src={coin2} alt="img" className="" />
            </div>
            <div className="inline-flex flex-col justify-center items-start">
              <div className="inline-flex justify-start items-center gap-2">
                <div className="justify-start text-neutral-900 text-sm font-normal ">
                  Account Balance
                </div>
                <div
                  className="w-4 h-4 relative cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <svg
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.58193 11.9193C3.35193 11.046 2.37859 9.91 1.82859 9.19266C1.67479 8.99465 1.59131 8.75106 1.59131 8.50033C1.59131 8.2496 1.67479 8.00601 1.82859 7.808C2.82393 6.50867 5.21193 3.83333 7.99993 3.83333C9.25059 3.83333 10.4199 4.37133 11.4199 5.08267"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M9.41999 7.09133C9.23485 6.90311 9.01428 6.75341 8.77099 6.65086C8.52771 6.54831 8.26653 6.49494 8.00252 6.49383C7.73851 6.49273 7.47689 6.54391 7.23275 6.64441C6.98862 6.74492 6.7668 6.89277 6.58009 7.07944C6.39339 7.2661 6.24548 7.48788 6.14492 7.732C6.04435 7.97611 5.99311 8.23771 5.99416 8.50172C5.9952 8.76574 6.04851 9.02693 6.151 9.27024C6.25349 9.51354 6.40314 9.73415 6.59132 9.91933"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M2.6665 13.8333L13.3332 3.16667"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M6.6665 12.9693C7.09931 13.0982 7.54827 13.1646 7.99984 13.1667C10.7878 13.1667 13.1758 10.4913 14.1712 9.192C14.3249 8.99381 14.4083 8.75006 14.4082 8.49922C14.4081 8.24838 14.3245 8.00471 14.1705 7.80667C13.8207 7.35033 13.4454 6.91408 13.0465 6.5"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.1712 7.808C14.4872 8.22133 14.4872 8.77933 14.1712 9.192C13.1758 10.4913 10.7878 13.1667 7.99984 13.1667C5.21184 13.1667 2.82384 10.4913 1.82851 9.192C1.67477 8.99409 1.59131 8.75061 1.59131 8.5C1.59131 8.24939 1.67477 8.00591 1.82851 7.808C2.82384 6.50867 5.21184 3.83333 7.99984 3.83333C10.7878 3.83333 13.1758 6.50867 14.1712 7.808Z"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M8 6.5C7.46957 6.5 6.96086 6.71071 6.58579 7.08579C6.21071 7.46086 6 7.96957 6 8.5C6 9.03043 6.21071 9.53914 6.58579 9.91421C6.96086 10.2893 7.46957 10.5 8 10.5C8.53043 10.5 9.03914 10.2893 9.41421 9.91421C9.78929 9.53914 10 9.03043 10 8.5C10 7.96957 9.78929 7.46086 9.41421 7.08579C9.03914 6.71071 8.53043 6.5 8 6.5Z"
                        stroke="#595959"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <div className="w-20 justify-start text-neutral-900 text-base font-semibold ">
                **********
              </div>
            </div>
          </div>
        </div>

        <div className="navbar-end gap-3 py-3">
          <div className="inline-flex justify-start items-center lg:gap-6 gap-2">
            {/* Profile Picture */}
            <div
              className="flex justify-start items-center cursor-pointer"
              //   onClick={() => router.push("/register")}
            >
              <div className="p-1 rounded-[48px] outline-1 outline-offset-[-1px] outline-green-900 flex justify-center items-center">
                <FaUserCircle size={50} color="#1976d2" />
              </div>
              <div className="px-2 justify-center items-center gap-2.5 hidden xl:flex">
                <div className="justify-start text-tertiary text-base font-normal">
                  <h5 className="font-[600] text-[#131217]">{user.username}</h5>
                  <h6 className="font-[400] text-[14px] flex items-center gap-2">
                    {user.email}
                    <span>
                      <svg
                        width="14"
                        height="15"
                        viewBox="0 0 14 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.3731 6.66L12.4664 5.60667C12.2931 5.40667 12.1531 5.03333 12.1531 4.76667V3.63333C12.1531 2.92667 11.5731 2.34666 10.8664 2.34666H9.73309C9.47309 2.34666 9.09309 2.20667 8.89309 2.03333L7.83976 1.12667C7.37976 0.733332 6.62643 0.733332 6.15976 1.12667L5.11309 2.04C4.91309 2.20667 4.53309 2.34666 4.27309 2.34666H3.11976C2.41309 2.34666 1.83309 2.92667 1.83309 3.63333V4.77333C1.83309 5.03333 1.69309 5.40667 1.52643 5.60667L0.626426 6.66666C0.239759 7.12666 0.239759 7.87333 0.626426 8.33333L1.52643 9.39333C1.69309 9.59333 1.83309 9.96667 1.83309 10.2267V11.3667C1.83309 12.0733 2.41309 12.6533 3.11976 12.6533H4.27309C4.53309 12.6533 4.91309 12.7933 5.11309 12.9667L6.16643 13.8733C6.62643 14.2667 7.37976 14.2667 7.84643 13.8733L8.89976 12.9667C9.09976 12.7933 9.47309 12.6533 9.73976 12.6533H10.8731C11.5798 12.6533 12.1598 12.0733 12.1598 11.3667V10.2333C12.1598 9.97333 12.2998 9.59333 12.4731 9.39333L13.3798 8.34C13.7664 7.88 13.7664 7.12 13.3731 6.66ZM9.77309 6.24L6.55309 9.46C6.45976 9.55333 6.33309 9.60666 6.19976 9.60666C6.06643 9.60666 5.93976 9.55333 5.84643 9.46L4.23309 7.84667C4.03976 7.65333 4.03976 7.33333 4.23309 7.14C4.42643 6.94666 4.74643 6.94666 4.93976 7.14L6.19976 8.4L9.06643 5.53333C9.25976 5.34 9.57976 5.34 9.77309 5.53333C9.96643 5.72667 9.96643 6.04666 9.77309 6.24Z"
                          fill="#27AE60"
                        />
                      </svg>
                    </span>
                  </h6>
                </div>
              </div>
            </div>
            {/* Notification Dropdown */}
            <div className="dropdown dropdown-end hidden sm:block">
              <div tabIndex={0} role="button" className="rounded-field">
                <div className="indicator cursor-pointer h-[48px] w-[48px] rounded-[42px] bg-[#ebebeb] flex justify-center items-center">
                  {/* <span className="indicator-item badge rounded-full bg-[#FCB716] w-6 h-6 text-xs">
                    12
                  </span> */}
                  <div>
                    <img
                      className="relative rounded-[44px]"
                      src={notifi}
                      alt="User Avatar"
                      width={24}
                      height={24}
                    />
                  </div>
                </div>
              </div>
              <div
                tabIndex={0}
                className="dropdown-content card card-sm bg-base-100 z-1 w-96 shadow-lg"
              >
                <div className="card-body">
                  <div className="overflow-y-auto max-h-[300px]">
                    <div className="cursor-default p-2 rounded-lg hover:bg-[#F5F5F5]">
                      <h6 className="text-base font-medium">Login success</h6>
                      <p className="text-sm font-light text-[#4C4C4C]">
                        Lorem Ipsum has been the industry's standard dummy text.
                      </p>
                    </div>
                    <div className="cursor-default p-2 rounded-lg hover:bg-[#F5F5F5]">
                      <h6 className="text-base font-medium">Login success</h6>
                      <p className="text-sm font-light text-[#4C4C4C]">
                        Lorem Ipsum is that it has a more-or-less normal
                        distribution of letters.
                      </p>
                    </div>
                    <div className="cursor-default p-2 rounded-lg hover:bg-[#F5F5F5]">
                      <h6 className="text-base font-medium">Deposit Failed</h6>
                      <p className="text-sm font-light text-[#4C4C4C]">
                        It is a long established fact that a reader will be
                        distracted by the readable.
                      </p>
                    </div>
                    <div className="cursor-default p-2 rounded-lg hover:bg-[#F5F5F5]">
                      <h6 className="text-base font-medium">
                        Withdraw Success
                      </h6>
                      <p className="text-sm font-light text-[#4C4C4C]">
                        Lorem Ipsum has been the industry's standard dummy text.
                      </p>
                    </div>
                    <div className="cursor-default p-2 rounded-lg hover:bg-[#F5F5F5]">
                      <h6 className="text-base font-medium">Login success</h6>
                      <p className="text-sm font-light text-[#4C4C4C]">
                        Lorem Ipsum has been the industry's standard dummy text.
                      </p>
                    </div>
                  </div>
                  <button
                    className="self-stretch p-3.5 bg-[#19592D] rounded-lg flex flex-col justify-center items-center gap-2.5 text-white text-base font-normal cursor-pointer"
                    // onClick={() => router.push("/notification")}
                  >
                    View All
                  </button>
                </div>
              </div>
            </div>

            <div>
              <button   onClick={handleLogout} className="px-6 py-2 border border-[#093B16] rounded-[40px] inline-flex justify-center items-center gap-2.5 bg-[#093B16] hover:bg-[#fff] hover:border-[#131217] transition-all duration-300  text-lg font-normal text-[#fff] hover:text-[#131217]">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Drawer for mobile menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg z-[999] transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden`}
      >
        <div className="w-full flex justify-end items-center pt-2 pr-2">
          {/* <span className="font-bold text-lg">Menu</span> */}
          <button
            className="bg-transparent outline-none border-0"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <ul className="menu p-4 w-full">
          {navItems.map((item, index) => (
            <li key={index} className="mb-2">
              <a
                className={item.active ? "active relative" : "relative"}
                onClick={handleNavClick}
              >
                {item.label}
                {item.badge && (
                  <div className="badge bg-[#FCB716] border border-[#FCB716] badge-xs absolute -top-1 left-12 text-neutral-900 text-[8px] font-semibold">
                    {item.badge}
                  </div>
                )}
              </a>
            </li>
          ))}
          <li className="mt-4">
            <NavLink
              to="login"
              className="block w-full text-center py-2 rounded-[48px] border border-[#19592D] text-[#19592D] font-normal"
              onClick={handleNavClick}
            >
              Login
            </NavLink>
          </li>
          <li className="mt-2">
            <NavLink
              to="register"
              className="block w-full text-center py-2 rounded-[48px] bg-[#19592D] text-white font-normal"
              onClick={handleNavClick}
            >
              Register
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/80 bg-opacity-30 z-[998] lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
}


import { useLocation, Link } from "react-router-dom";
import "flowbite";
import { NavLink } from "react-router-dom";
import logo1 from "../../assets/image/inner/exchange.svg"
import logo2 from "../../assets/image/inner/down-left.svg"
import logo3 from "../../assets/image/inner/down-right.svg"

import logo4 from "../../assets/image/inner/acc.svg"
import logo5 from "../../assets/image/inner/support.svg"
import logo6 from "../../assets/image/inner/logout.svg"

import coin1 from "../../assets/image/inner/coin1.png"
import coin2 from "../../assets/image/inner/coin2.png"

import notifi from "../../assets/image/inner/notifi.png"

const menuItems = [
  { label: "KYC", to: "/kyc", icon: logo4 },
  // { label: "Deposit", to: "/deposit", icon: logo2 },
  // { label: "Withdraw", to: "/withdraw", icon: logo3 },
];

const supportItems = [
  // {
  //   label: "Account Settings",
  //   to: "/account-settings",
  //   icon: logo4,
  // },
  // {
  //   label: "Support Ticket",
  //   to: "/support-ticket",
  //   icon: logo5,
  // },
  { label: "Logout", to: "/help", icon: logo6 },
];

export default function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <aside
      id="logo-sidebar"
      className="fixed top-0 left-0 z-40 w-64  lg:pt-[85px] pt-[82px] transition-transform -translate-x-full  lg:translate-x-0 "
      aria-label="Sidebar"
      aria-hidden="true"
    >
      <div className="min-h-[100vh] px-3 py-4 overflow-y-auto bg-[#fff] lg:rounded-[12px] border-[#ebebeb] lg:m-[5px]">
        <ul className="space-y-1 border-b border-zinc-300 pb-2 ">
          {menuItems.map((item) => (
            <li key={item.label} className="group transition-none">
              <NavLink
                to={item.to}
                className={`flex items-center p-3 rounded-[6px]  transition-none
        ${isActive(item.to)
                    ? "text-white font-medium bg-[radial-gradient(163.93%_141.42%_at_0.09%_0%,_#056820_0%,_#041e0b_59.25%,_#056820_100%)]"
                    : "text-[#131217] text-[16px] font-normal hover:text-white hover:bg-[radial-gradient(163.93%_141.42%_at_0.09%_0%,_#056820_0%,_#041e0b_59.25%,_#056820_100%)]"
                  }`}
              >
                {item.icon ? (
                  <img
                    className={`shrink-0 w-5 h-5  
            group-hover:invert brightness-200
            ${pathname === item.to ? "invert brightness-200" : ""}
          `}
                    src={item.icon}
                    alt={item.label}
                    width={20}
                    height={20}
                  />
                ) : (
                  <span className="shrink-0 w-5 h-5" />
                )}
                <span
                  className={`flex-1 ms-3 ${isActive(item.to) ? "text-white" : "group-hover:text-white"
                    }`}
                >
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}


          {/* <li className="group block lg:hidden">
            <NavLink
              to="/products"
              className={`flex items-center p-3 rounded relative hover:bg-white hover:text-[#19592D] focus:bg-white focus:text-[#19592D]
              ${pathname === "/products"
                  ? "bg-white text-[#19592D] font-medium"
                  : "text-[#595959] text-sm font-normal"
                }"
            `}
            >
              <img
                className={`shrink-0 w-5 h-5 transition duration-75 grayscale contrast-75
                  group-hover:filter-none
                  ${pathname === "/products" ? "filter-none" : ""}
                `}
                src="/images/menu_icon_10.svg"
                alt="Notifications"
                width={20}
                height={20}
              />
              <span className="ms-3 group-hover:text-[#19592D] flex-1">
                Trade
              </span>
              <span className="badge bg-[#FCB716] border border-[#FCB716] badge-xs text-neutral-900 text-[10px] font-medium absolute top-2 left-21">
                Soon
              </span>
            </NavLink>
          </li> */}


          {/* Notifications: visible only below md */}

        </ul>

        {/* <ul className="fixed bottom-[15px]"> */}
        <ul className="mt-3">
          <li className="group block lg:hidden mt-2">
            <div className="w-full p-2 rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex justify-start items-center gap-2 me-4">
              <div className="w-[30px] h-[30px] relative overflow-hidden">
                <div>
                  <img src={coin1} alt="img" className="" />
                </div>
              </div>
              <div className="inline-flex flex-col justify-center items-start">
                <div className="inline-flex justify-start items-center gap-2">
                  <div className="justify-start text-neutral-900 text-[13px] font-normal ">Account Balance</div>
                  <div className="w-4 h-4 relative overflow-hidden">
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.58193 11.9193C3.35193 11.046 2.37859 9.91 1.82859 9.19266C1.67479 8.99465 1.59131 8.75106 1.59131 8.50033C1.59131 8.2496 1.67479 8.00601 1.82859 7.808C2.82393 6.50867 5.21193 3.83333 7.99993 3.83333C9.25059 3.83333 10.4199 4.37133 11.4199 5.08267" stroke="#595959" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M9.41999 7.09133C9.23485 6.90311 9.01428 6.75341 8.77099 6.65086C8.52771 6.54831 8.26653 6.49494 8.00252 6.49383C7.73851 6.49273 7.47689 6.54391 7.23275 6.64441C6.98862 6.74492 6.7668 6.89277 6.58009 7.07944C6.39339 7.2661 6.24548 7.48788 6.14492 7.732C6.04435 7.97611 5.99311 8.23771 5.99416 8.50172C5.9952 8.76574 6.04851 9.02693 6.151 9.27024C6.25349 9.51354 6.40314 9.73415 6.59132 9.91933" stroke="#595959" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M2.6665 13.8333L13.3332 3.16667" stroke="#595959" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M6.6665 12.9693C7.09931 13.0982 7.54827 13.1646 7.99984 13.1667C10.7878 13.1667 13.1758 10.4913 14.1712 9.192C14.3249 8.99381 14.4083 8.75006 14.4082 8.49922C14.4081 8.24838 14.3245 8.00471 14.1705 7.80667C13.8207 7.35033 13.4454 6.91408 13.0465 6.5" stroke="#595959" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="w-20 justify-start text-neutral-900 text-base font-semibold ">0.000000</div>
              </div>
            </div>
          </li>
          <li className="group block lg:hidden mb-2">
            <div className="w-full mt-2 p-2 rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex justify-start items-center gap-2">
              <div className="w-[30px] h-[30px] relative overflow-hidden">
                <img src={coin2} alt="img" className="" />
              </div>
              <div className="inline-flex flex-col justify-center items-start">
                <div className="inline-flex justify-start items-center gap-2">
                  <div className="justify-start text-neutral-900 text-[13px] font-normal ">Account Balance</div>
                  <div className="w-4 h-4 relative overflow-hidden">
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.1712 7.808C14.4872 8.22133 14.4872 8.77933 14.1712 9.192C13.1758 10.4913 10.7878 13.1667 7.99984 13.1667C5.21184 13.1667 2.82384 10.4913 1.82851 9.192C1.67477 8.99409 1.59131 8.75061 1.59131 8.5C1.59131 8.24939 1.67477 8.00591 1.82851 7.808C2.82384 6.50867 5.21184 3.83333 7.99984 3.83333C10.7878 3.83333 13.1758 6.50867 14.1712 7.808Z" stroke="#595959" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M8 6.5C7.46957 6.5 6.96086 6.71071 6.58579 7.08579C6.21071 7.46086 6 7.96957 6 8.5C6 9.03043 6.21071 9.53914 6.58579 9.91421C6.96086 10.2893 7.46957 10.5 8 10.5C8.53043 10.5 9.03914 10.2893 9.41421 9.91421C9.78929 9.53914 10 9.03043 10 8.5C10 7.96957 9.78929 7.46086 9.41421 7.08579C9.03914 6.71071 8.53043 6.5 8 6.5Z" stroke="#595959" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="w-20 justify-start text-neutral-900 text-base font-semibold ">**********</div>
              </div>
            </div>
          </li>
          <li className="group block sm:hidden">
            <NavLink
              to="/notifications"
              className={`flex items-center p-3 rounded hover:bg-white hover:text-[#19592D] focus:bg-white focus:text-[#19592D]
              ${pathname === "/products"
                  ? "bg-white text-[#19592D] font-medium"
                  : "text-[#595959] text-sm font-normal"
                }"
            `}
            >
              <img
                className={`shrink-0 w-5 h-5 transition duration-75 grayscale contrast-75
                  group-hover:filter-none
                  ${pathname === "/products" ? "filter-none" : ""}
                `}
                src={notifi}
                alt="Notifications"
                width={20}
                height={20}
              />
              <span className="ms-3 text-[#131217] text-[16px] flex-1 group-hover:text-[#19592D]">
                Notifications
              </span>
              {/* <span className="inline-flex items-center justify-center w-3 h-3 p-3 ms-3 text-xs font-medium text-blue-800 bg-[#FCB716] rounded-full">
                3
              </span> */}
            </NavLink>
          </li>

          {supportItems.map((item) => (
            <li key={item.label} className="group">
              <NavLink
                to={item.to}
                className={`flex items-center p-3 rounded hover:bg-white hover:text-[#19592D] focus:bg-white focus:text-[#19592D]
                  ${isActive(item.to)
                    ? "bg-white text-[#19592D] font-medium"
                    : "text-[#131217] text-[16px] font-normal"
                  }"
                `}
              >
                {item.icon ? (
                  <img
                    className={`shrink-0 w-5 h-5 transition duration-75 grayscale contrast-75
                        group-hover:filter-none
                        ${pathname === item.to ? "filter-none" : ""}
                      `}
                    src={item.icon}
                    alt={item.label}
                    width={20}
                    height={20}
                  />
                ) : (
                  <span className="shrink-0 w-5 h-5" />
                )}
                <span className="ms-3 group-hover:text-[#19592D]">
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

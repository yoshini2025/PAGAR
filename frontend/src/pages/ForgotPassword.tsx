import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/image/logo.svg";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!email || !username) {
    toast.error("Please fill in all fields");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:8000/api/user/forgot-password",
      { email, username }
    );

    toast.success(res.data.message);
    navigate("/reset", { state: { email,username } });
  } catch (err: any) {
    console.error(err.response?.data);
    toast.error(
      err.response?.data?.message ||
      err.response?.data?.error ||
      "Something went wrong"
    );
  }
};


  return (
    <main className="min-h-screen auth_bg flex items-center justify-center">
       <ToastContainer position="top-center" autoClose={2000} />
      <div className="container m-auto">
        <div className="px-1 py-1 sm:py-24 sm:px-24 rounded-2xl inline-flex flex-col justify-start items-start gap-12 w-full lg:w-[576px]">
          <div className="relative">
            <Link to="/">
              <img src={Logo} alt="Logo" />
            </Link>
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-9">
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <h2 className="justify-start text-[#093b16] text-5xl font-normal leading-9">
                Forgot Password
              </h2>
              <div className="self-stretch justify-start text-[#131217] text-base font-normal">
                Enter your registered username with email address and we will
                send you a link to reset your password
              </div>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="w-full sm:w-96 flex flex-col justify-start items-start gap-4">
                <div className="self-stretch p-2 bg-neutral-900/5 rounded-lg flex flex-col justify-start items-start gap-2.5 ">
                  <div className="inline-flex justify-start items-center gap-4 w-full pl-2">
                    <div
                      data-svg-wrapper
                      data-style="twotone"
                      className="relative"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17 8C17 8.98891 16.7068 9.95561 16.1573 10.7779C15.6079 11.6001 14.827 12.241 13.9134 12.6194C12.9998 12.9978 11.9945 13.0969 11.0245 12.9039C10.0546 12.711 9.16373 12.2348 8.46447 11.5355C7.7652 10.8363 7.289 9.94536 7.09607 8.97545C6.90315 8.00555 7.00216 7.00021 7.3806 6.08658C7.75904 5.17295 8.3999 4.39206 9.22215 3.84265C10.0444 3.29324 11.0111 3 12 3C13.3261 3 14.5979 3.52678 15.5355 4.46447C16.4732 5.40215 17 6.67392 17 8ZM13 13H11C9.14348 13 7.36301 13.7375 6.05025 15.0503C4.7375 16.363 4 18.1435 4 20C4 20.2652 4.10536 20.5196 4.29289 20.7071C4.48043 20.8946 4.73478 21 5 21H19C19.2652 21 19.5196 20.8946 19.7071 20.7071C19.8946 20.5196 20 20.2652 20 20C20 18.1435 19.2625 16.363 17.9497 15.0503C16.637 13.7375 14.8565 13 13 13Z"
                          stroke="#093B16"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="pl-3 border-l border-neutral-900/50 flex justify-center items-center gap-2.5 text-zinc-600 text-sm font-normal w-full">
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        className="text-[#131217] text-base font-normal input border-0 outline-0 focus:outline-0 bg-transparent focus:shadow-none placeholder:text-[#131217]/75
                      "
                      />
                    </div>
                  </div>
                </div>

                <div className="self-stretch p-2 bg-neutral-900/5 rounded-lg flex flex-col justify-start items-start gap-2.5 ">
                  <div className="inline-flex justify-start items-center gap-4 w-full pl-2">
                    <div
                      data-svg-wrapper
                      data-style="twotone"
                      className="relative"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3.68 5.45L11.38 11.51C11.5565 11.6495 11.775 11.7254 12 11.7254C12.225 11.7254 12.4435 11.6495 12.62 11.51L20.32 5.45M20 19H4C3.73478 19 3.48043 18.8946 3.29289 18.7071C3.10536 18.5196 3 18.2652 3 18V6C3 5.73478 3.10536 5.48043 3.29289 5.29289C3.48043 5.10536 3.73478 5 4 5H20C20.2652 5 20.5196 5.10536 20.7071 5.29289C20.8946 5.48043 21 5.73478 21 6V18C21 18.2652 20.8946 18.5196 20.7071 18.7071C20.5196 18.8946 20.2652 19 20 19Z"
                          stroke="#093B16"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="pl-3 border-l border-neutral-900/50 flex justify-center items-center gap-2.5 text-zinc-600 text-sm font-normal w-full">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="text-[#131217] text-base font-normal input border-0 outline-0 focus:outline-0 bg-transparent focus:shadow-none placeholder:text-[#131217]/75
                      "
                      />
                    </div>
                  </div>
                </div>
              </div>
<br />
              <div className="self-stretch flex flex-col justify-start items-start gap-4">
                <button className="self-stretch p-3.5 bg-[#093b16] rounded-[40px]  flex flex-col justify-center items-center gap-2.5 text-white text-lg font-normal cursor-pointer transition-all duration-300 hover:[transform:translateY(-3px)] hover:shadow-xl">
                  Submit
                </button>
                <div className="justify-center w-full flex sm:justify-start gap-1 flex-col sm:flex-row items-center sm:items-start">
                  <span className="text-[#131217] text-base font-normal">
                    Go back to{" "}
                  </span>
                  <Link
                    to="/login"
                    className="text-green-950 text-base font-normal hover:underline"
                  >
                    Login
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;

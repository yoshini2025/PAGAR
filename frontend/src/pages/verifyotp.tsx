import React, { useState, FormEvent, ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios, { AxiosError } from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Logo from "../assets/image/logo.svg";

const verifyotp: React.FC = () => {
  const [otp, setOtp] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const email = localStorage.getItem("email");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      toast.error("Email not found. Please register again.");
      setTimeout(() => navigate("/register"), 1500);
      return;
    }

    setLoading(true);
    setMsg("");
    try {
      const res = await axios.post<{ message: string }>(
        "http://localhost:8000/api/user/verify-otp",
        { email, otp }
      );
      toast.success(res.data.message);
      // toast.success(msg||"verified successfully!")
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setMsg(error.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setOtp(value);
  };
  return (
    <main className="min-h-screen auth_bg flex items-center justify-center">
      <ToastContainer
  position="top-center"
  autoClose={2500}
  hideProgressBar={false}
  closeOnClick
  pauseOnHover
  draggable
  theme="colored"
/>


      <div className="container m-auto">
        <div className="px-1 py-1 sm:py-24 sm:px-24 rounded-2xl inline-flex flex-col justify-start items-start gap-12">
          <div className="relative">
            <Link to="/">
              <img src={Logo} alt="Logo" />
            </Link>
          </div>
          <div className="self-stretch flex flex-col justify-start items-start gap-9">
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <h2 className="justify-start text-[#093b16] text-5xl font-normal leading-9">
                Verify OTP
              </h2>
              <div className="self-stretch justify-start text-[#131217] text-base font-normal">
                Fast, trusted, and built for your everyday needs.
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
                          d="M15 11.0001C14.9994 10.4746 14.8607 9.95852 14.598 9.50346C14.3352 9.0484 13.9575 8.67035 13.5027 8.40714C13.0479 8.14393 12.5319 8.0048 12.0064 8.00367C11.481 8.00254 10.9644 8.13945 10.5085 8.40071C10.0526 8.66196 9.67324 9.03839 9.40851 9.49231C9.14378 9.94623 9.00293 10.4617 9.00005 10.9872C8.99716 11.5127 9.13235 12.0297 9.39208 12.4865C9.6518 12.9433 10.027 13.3238 10.48 13.5901L10.24 14.8001C10.21 14.9471 10.2134 15.0989 10.25 15.2444C10.2866 15.3899 10.3555 15.5252 10.4515 15.6405C10.5476 15.7557 10.6683 15.8479 10.8048 15.9101C10.9413 15.9724 11.09 16.0031 11.24 16.0001H12.8C12.95 16.0031 13.0987 15.9724 13.2352 15.9101C13.3717 15.8479 13.4924 15.7557 13.5885 15.6405C13.6845 15.5252 13.7534 15.3899 13.79 15.2444C13.8266 15.0989 13.83 14.9471 13.8 14.8001L13.56 13.5901C14.0037 13.32 14.3697 12.9393 14.6221 12.4853C14.8745 12.0313 15.0047 11.5195 15 11.0001Z"
                          stroke="#093B16"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                          stroke="#093B16"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="pl-3 border-l border-neutral-900/50 flex justify-center items-center gap-2.5 text-zinc-600 text-sm font-normal w-full relative">
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Enter your OTP"
                        name="password"
                        value={otp}
                        onChange={handleOtpChange}
                        required
                        maxLength={6}
                        className="w-full input border-0 outline-0 focus:outline-0 bg-transparent focus:shadow-none text-[#131217] text-base font-normal placeholder:text-[#131217]/75"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="self-stretch flex flex-col justify-start items-start gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="self-stretch p-3.5 bg-[#093b16] rounded-[40px] flex flex-col justify-center items-center gap-2.5 text-white text-lg font-normal cursor-pointer transition-all duration-300 hover:[transform:translateY(-3px)] hover:shadow-xl"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default verifyotp;

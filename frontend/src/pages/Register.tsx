import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/image/logo.svg";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


interface RegisterForm {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  agree: boolean;
}

const Register: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<RegisterForm>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.username ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!form.agree) {
      toast.error("You must agree to the Terms and Privacy Policy");
      return;
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:8000/api/user/create", form);
      toast.success("OTP sent successfully.");
      localStorage.setItem("email", form.email);
      setTimeout(() => navigate("/verify-otp"), 1500);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen auth_bg flex items-center justify-center">
      <ToastContainer
  position="top-center"
  autoClose={2500}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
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
                Register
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
                        placeholder="Enter your username"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        required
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
                        placeholder="Enter your email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                   
                        required
                        className="text-[#131217] text-base font-normal input border-0 outline-0 focus:outline-0 bg-transparent focus:shadow-none placeholder:text-[#131217]/75"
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
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full input border-0 outline-0 focus:outline-0 bg-transparent focus:shadow-none text-[#131217] text-base font-normal placeholder:text-[#131217]/75
"
                      />
                      <span
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer z-10"
                        onClick={() => setShowPassword((prev) => !prev)}
                        tabIndex={0}
                        role="button"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="size-6 text-[#c4c4c4]"
                          >
                            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                            <path
                              fill-rule="evenodd"
                              d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                              clip-rule="evenodd"
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="size-6 text-[#c4c4c4]"
                          >
                            <path d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM22.676 12.553a11.249 11.249 0 0 1-2.631 4.31l-3.099-3.099a5.25 5.25 0 0 0-6.71-6.71L7.759 4.577a11.217 11.217 0 0 1 4.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113Z" />
                            <path d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0 1 15.75 12ZM12.53 15.713l-4.243-4.244a3.75 3.75 0 0 0 4.244 4.243Z" />
                            <path d="M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 0 0-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 0 1 6.75 12Z" />
                          </svg>
                        )}
                      </span>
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
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                        className="w-full input border-0 outline-0 focus:outline-0 bg-transparent focus:shadow-none text-[#131217] text-base font-normal placeholder:text-[#131217]/75
"
                      />
                      <span
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer z-10"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        tabIndex={0}
                        role="button"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="size-6 text-[#c4c4c4]"
                          >
                            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                            <path
                              fill-rule="evenodd"
                              d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                              clip-rule="evenodd"
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="size-6 text-[#c4c4c4]"
                          >
                            <path d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM22.676 12.553a11.249 11.249 0 0 1-2.631 4.31l-3.099-3.099a5.25 5.25 0 0 0-6.71-6.71L7.759 4.577a11.217 11.217 0 0 1 4.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113Z" />
                            <path d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0 1 15.75 12ZM12.53 15.713l-4.243-4.244a3.75 3.75 0 0 0 4.244 4.243Z" />
                            <path d="M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 0 0-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 0 1 6.75 12Z" />
                          </svg>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-4">
                <div className="w-full flex items-center justify-between sm:flex-row flex-col gap-y-5">
                  <label className="label">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={form.agree}
                      onChange={handleChange}
                      className="checkbox w-5 h-5 rounded border border-neutral-900 bg-white 
             checked:bg-white checked:border-neutral-900 checked:accent-neutral-900 "
                    />

                    <span className="text-neutral-900 text-base font-normal flex flex-wrap">
                      <span>I Understand </span>{" "}
                      <Link
                        to="/"
                        className="text-[#093b16] text-base font-normal ml-1 hover:underline"
                      >
                        Terms of Use
                      </Link>{" "}
                      <span className="ml-1 mr-1"> and </span>{" "}
                      <Link
                        to="/"
                        className="text-[#093b16] text-base font-normal hover:underline"
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                </div>
                <button className="self-stretch p-3.5 bg-[#093b16] rounded-[40px] flex flex-col justify-center items-center gap-2.5 text-white text-lg font-normal cursor-pointer transition-all duration-300 hover:[transform:translateY(-3px)] hover:shadow-xl">
                  Register
                </button>
                <div className="justify-center w-full flex sm:justify-start gap-1 flex-col sm:flex-row items-center sm:items-start">
                  <span className="text-[#131217] text-base font-normal">
                    Already have an account?{" "}
                  </span>
                  <Link
                    to="/login"
                    className="text-[#093b16] text-base font-normal hover:underline"
                  >
                    Login Here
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

export default Register;

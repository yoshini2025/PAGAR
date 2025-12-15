import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "../../components/Layout/Header";
import Footer from "../../components/Layout/Footer";

import mainimg from "../../assets/image/home/main_img1.png";
import img1 from "../../assets/image/home/img1.png";
import img2 from "../../assets/image/home/img2.png";
import img3 from "../../assets/image/home/img3.png";
import circle from "../../assets/image/home/circle.png";
import FaqSection from "./sections/FaqSection";

import logo from "../../assets/image/home/circle.png";

// Scroll to Top
function ScrollToTopOnMount() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}



const HomePage: React.FC = () => {
  useEffect(() => {
    AOS.init();
  }, []);


  return (
    <main id="Home">
      <Header />
      <ScrollToTopOnMount />
      <section className="relative  overflow-hidden" >
        <div className="container-fluid">
          <div className="w-full lg:min-h-screen flex flex-col lg:flex-row  items-center border-b border-[rgba(9, 59, 22, 0.15)] ">
            <div className="lg:w-1/2  order-2 lg:order-1 w-[90%]" data-aos="fade-up" data-aos-duration="2000">
              <div className="">
                <img
                  src={mainimg}
                  alt="img"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="lg:w-1/2 w-full lg:border-l border-[rgba(9, 59, 22, 0.15)] lg:h-screen flex items-center  xl:pl-20 lg:pt-0 pt-[200px] p-10 order-1 lg:order-2">
              <div className="lg:text-start text-center w-full">
                <h6 className="2xl:text-[62px] text-[42px] tracking-[-0.04em] leading-[120%]" data-aos="fade-up" data-aos-duration="2000" >Start your crypto<br></br> journey with</h6>
                <h1 className="2xl:text-[140px] lg:text-[90px] text-[70px] leading-[130%] text-[#093B16] ml-[-5px] py-2 lg:py-0 " data-aos="fade-up" data-aos-duration="2000">PAGAR</h1>
                <p className="text-[20px] md:mt-0 mt-3 mb-8 sm:w-[70%] lg:w-full mx-auto" data-aos="fade-up" data-aos-duration="2000">Buy PAGAR token from anywhere at anytime – simple, secure, and ready for growth.</p>
                <Link to="/comingsoon" className="px-6 py-2 border border-[#093B16] rounded-[40px] inline-flex justify-center items-center gap-2.5 bg-[#093B16] hover:bg-[#fff] hover:border-[#131217] transition-all duration-300  text-lg font-normal text-[#fff] hover:text-[#131217]" data-aos="fade-up" data-aos-duration="2000">
                  Buy Token
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="xl:py-[100px] py-[70px] bg-[#f5faf6]" id="Whychoose">
        <div className="container">
          <h2 className="text-center text-[#093b16] 2xl:text-[62px] text-[42px] xl:pb-[72px] pb-[32px]" data-aos="fade-up" data-aos-duration="2000">Why buy PAGAR token?</h2>
          <div className="w-full lg:flex gap-[48px]">
            <div className="lg:w-1/3 w-full mb-10 lg:mb-0" data-aos="fade-up" data-aos-duration="2000">
              <div className="bg-[#fff] border border-[#093B16]/15 rounded-[24px] p-[36px] flex flex-col items-center text-center gap-[24px] h-full">
                <div className="">
                  <img
                    src={img1}
                    alt="img"
                    className="img-fluid"
                  />
                </div>
                <h3 className="2xl:text-[28px] text-[22px]">Buy Pager Token</h3>
                <p className="text-[#131217]/75 2xl:text-[20px] text-[18px] w-[70%] lg:w-full">Purchase tokens with confidence from a verified and trusted source</p>
              </div>
            </div>
            <div className="lg:w-1/3 w-full mb-10 lg:mb-0" data-aos="fade-up" data-aos-duration="2000" data-aos-delay="300">
              <div className="bg-[#fff] border border-[#093B16]/15 rounded-[24px] p-[36px] flex flex-col items-center text-center gap-[24px] h-full">
                <div className="">
                  <img
                    src={img2}
                    alt="img"
                    className="img-fluid"
                  />
                </div>
                <h3 className="2xl:text-[28px] text-[22px]">Secure Transactions</h3>
                <p className="text-[#131217]/75 2xl:text-[20px] text-[18px] w-[70%] lg:w-full">Every step is safeguarded, ensuring the safety of your assets</p>
              </div>
            </div>
            <div className="lg:w-1/3 w-full" data-aos="fade-up" data-aos-duration="2000" data-aos-delay="600">
              <div className="bg-[#fff] border border-[#093B16]/15 rounded-[24px] p-[36px] flex flex-col items-center text-center gap-[24px] h-full">
                <div className="">
                  <img
                    src={img3}
                    alt="img"
                    className="img-fluid"
                  />
                </div>
                <h3 className="2xl:text-[28px] text-[22px]">Get Ready to Grow</h3>
                <p className="text-[#131217]/75 2xl:text-[20px] text-[18px] w-[70%] lg:w-full">Once purchased, your tokens are ready for staking and reward programs</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className=""  id="Howtoget">
        <div className="container-fluid lg:px-[90px] px-5 lg:border-b border-[#093B16]/15">
          <div className="w-full lg:flex gap-[48px] h-full">
            <div className="lg:w-1/2 h-full w-full xl:py-[100px] lg:py-[70px] pt-[70px] pb-[30px]">
              <div className="sticky lg:top-[150px] text-center lg:text-start">
                <h6 className="2xl:text-[62px] text-[42px] tracking-[-0.04em] leading-[120%]" data-aos="fade-up" data-aos-duration="2000">How to get</h6>
                <h1 className="2xl:text-[140px] lg:text-[90px] text-[70px] leading-[130%] text-[#093B16] ml-[-5px] py-2" data-aos="fade-up" data-aos-duration="2000">Started</h1>
                <p className="text-[20px] mb-8 xl:w-[90%] lg:w-full w-[70%] mx-auto xl:mx-0" data-aos="fade-up" data-aos-duration="2000">Buying PAGAR is the first step toward unlocking powerful staking benefits and referral rewards.</p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full lg:border-l border-[#093B16]/15 h-full flex justify-center lg:justify-start items-center xl:py-[100px] lg:py-[70px] pt-0">
              <div className="2xl:px-[100px] px-[50px] flex flex-col xl:gap-[100px] gap-[50px] ">
                <div
                  className="relative before:content-[''] before:absolute before:2xl:left-[-25%] before:left-[-18%] before:top-1/2 before:-translate-y-1/2 before:2xl:w-20 before:w-10 before:2xl:h-20 before:h-10  before:bg-no-repeat before:bg-contain before:bg-[url('../../assets/image/home/circle.png')]"
                data-aos="fade-up" data-aos-duration="2000">
                  <h4 className="2xl:text-[48px] text-[24px]">Register your account</h4>
                  <p className="2xl:text-[26px] text-[18px] text-[#131217]/75">
                    Create your account and start your journey today.
                  </p>
                </div>
                <div
                  className="relative before:content-[''] before:absolute before:2xl:left-[-25%] before:left-[-18%] before:top-1/2 before:-translate-y-1/2 before:2xl:w-20 before:w-10 before:2xl:h-20 before:h-10 before:bg-no-repeat before:bg-contain before:bg-[url('../../assets/image/home/circle.png')]"
                data-aos="fade-up" data-aos-duration="2000">
                  <h4 className="2xl:text-[48px] text-[24px]">Verify your KYC</h4>
                  <p className="2xl:text-[26px] text-[18px] text-[#131217]/75">Complete your KYC to unlock full access.</p>
                </div>
                <div
                  className="relative before:content-[''] before:absolute before:2xl:left-[-25%] before:left-[-18%] before:top-1/2 before:-translate-y-1/2 before:2xl:w-20 before:w-10 before:2xl:h-20 before:h-10 before:bg-no-repeat before:bg-contain before:bg-[url('../../assets/image/home/circle.png')]"
                data-aos="fade-up" data-aos-duration="2000">
                  <h4 className="2xl:text-[48px] text-[24px]">Buy PAGAR token</h4>
                  <p className="2xl:text-[26px] text-[18px] text-[#131217]/75">Buy PAGAR tokens securely in just a few clicks.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="xl:py-[100px] py-[70px]">
  <div
    className="
      container-fluid 
      lg:mx-[90px] mx-5 
      relative bg-[#093B16] rounded-[24px] overflow-hidden
    "
    data-aos="fade-up"
    data-aos-duration="2000"
  >
    {/* Background Image with opacity */}
    <div className="absolute inset-0 bg-[url('/src/assets/image/home/banner1.png')] bg-cover bg-left lg:bg-center bg-no-repeat opacity-40"></div>

    {/* Content */}
    <div className="relative w-full lg:flex gap-[48px]">
      <div className="xl:w-1/2 lg:px-[30px] md:mx-auto md:w-[70%] mx-5">
        <div className="xl:py-[100px] py-[70px]">
          <h2 className="2xl:text-[64px] text-[42px] text-[#f5faf6]">
            Fuel your financial freedom
          </h2>
          <p className="2xl:text-[26px] text-[22px] text-[#f5faf6] font-[300] py-[36px] xl:w-[80%]">
            Buy PAGAR Tokens and empower your journey toward smarter, stronger investments.
          </p>
          <Link
            to="/comingsoon"
            className="px-6 py-2 border border-[#131217] rounded-[40px] inline-flex justify-center items-center gap-2.5 bg-[#131217] hover:bg-[#fff] hover:border-[#093B16] transition-all duration-300 text-lg font-normal text-[#fff] hover:text-[#131217]"
          >
            Buy Token
          </Link>
        </div>
      </div>
    </div>
  </div>
</section>


<div id="FAQ">
      <FaqSection />
</div>
      <Footer />
    </main>
  );
};

export default HomePage;

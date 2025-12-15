import React, { useState, useEffect } from "react";
import AOS from "aos";

const FaqSection: React.FC = () => {
  const [openItem, setOpenItem] = useState<string | null>("0");

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  useEffect(() => {
    AOS.init();
  }, []);

const CaretIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    width="14"
    height="9"
    viewBox="0 0 14 9"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transform transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
  >
    <path
      d="M13.6922 7.3083L7.44219 1.0583C7.38415 1.00019 7.31522 0.954091 7.23934 0.922638C7.16347 0.891185 7.08214 0.874997 7 0.874997C6.91787 0.874997 6.83654 0.891185 6.76067 0.922638C6.68479 0.954091 6.61586 1.00019 6.55782 1.0583L0.307816 7.3083C0.220309 7.39571 0.160705 7.50712 0.136548 7.62842C0.112392 7.74972 0.12477 7.87547 0.172115 7.98973C0.21946 8.104 0.299644 8.20164 0.402515 8.27031C0.505386 8.33898 0.626319 8.37559 0.750004 8.37549H13.25C13.3737 8.37559 13.4946 8.33898 13.5975 8.27031C13.7004 8.20164 13.7805 8.104 13.8279 7.98973C13.8752 7.87547 13.8876 7.74972 13.8635 7.62842C13.8393 7.50712 13.7797 7.39571 13.6922 7.3083Z"
      fill="#131217"
    />
  </svg>
);

  return (
    <section className="xl:py-24 py-[50px]">
      <div className="container mx-auto px-4">
        <div
          className="text-center justify-start bg-green-gradient bg-clip-text text-transparent xl:text-[62px] text-[42px] font-normal leading-normal"
          data-aos="fade-up"
          data-aos-duration="2000"
        >
          Frequently Asked Questions
        </div>
        <div className="block lg:flex justify-center items-start mb-8 lg:gap-36 mt-16"  data-aos="fade-up"
            data-aos-duration="2000">
          <div
            className="w-full"
          >
            {/* FAQ Item 1 */}
            <div
              className={`border py-[32px] border-zinc-300 overflow-hidden rounded-t-[24px] ${openItem === "0" ? "bg-[#f5faf6]" : "bg-white"
                }`} 
            >
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("0")}
              >
                <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">1</div>
                  </div>
                  <span>
                    What is Pagar Exchange?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "0"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "0"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>
Pagar Exchange is a decentralized cryptocurrency trading platform where you can buy, sell, and
swap digital assets securely. It combines user-friendly features with real-time market access,
competitive fees, and compliance-driven security, making it suitable for both beginners and
professionals.             
</p>
                </div>
              </div>
            </div>
            {/* FAQ Item 2 */}
            <div className={`border border-t-0 py-[32px] overflow-hidden ${openItem === "1" ? "bg-[#f5faf6]" : "bg-white"
              }`} >
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("1")}
              >
                <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">2</div>
                  </div>
                  <span>
                    Which cryptocurrencies are supported?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "1"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "1"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>
                    We currently support major cryptocurrencies like BNB, USDT, BTC, ETH, and Pagar (PAGAR),
along with other BEP-20 tokens. Additional tokens are regularly listed based on community demand
and partnerships..
                  </p>
                </div>
              </div>
            </div>
            {/* FAQ Item 3 */}
            <div className={`border border-t-0 py-[32px] overflow-hidden ${openItem === "2" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("2")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">3</div>
                  </div>
                  <span>
                   How do I start trading on Pagar Exchange?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "2"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "2"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <ul className="list-disc pl-10">
<li>Create your account on Pagar Exchange.</li>
<li>Complete the mandatory KYC verification.</li>
<li>Connect your crypto wallet (MetaMask, Trust Wallet, or WalletConnect).</li>
<li>Deposit supported assets (BNB, USDT, or PAGAR).</li>
<li>Select a trading pair and confirm your swap.</li>
                  </ul>
                 
                </div>
              </div>
            </div>
            {/* FAQ Item 4 */}
            <div className={`border border-t-0  py-[32px] overflow-hidden ${openItem === "3" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("3")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">4</div>
                  </div>
                  <span>
                   Is Pagar Exchange centralized or decentralized?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "3"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "3"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>Pagar Exchange runs on decentralized smart contracts deployed on the BNB Smart Chain,
ensuring transparency and non-custodial trading. However, unlike many DEX platforms, KYC
verification is required for added compliance and security.</p>
                 
                </div>
              </div>
            </div>
            {/* FAQ Item 5 */}
            <div className={`border border-t-0  py-[32px] overflow-hidden ${openItem === "4" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("4")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">5</div>
                  </div>
                  <span>
                  What are the trading fees?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "4"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "4"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>Trading fees on Pagar Exchange are simple and transparent:</p>
                  <ul className="list-disc pl-10">
                    <li>Swap Fee: 0.2% per trade.</li>
                    <li>Liquidity Providers (LPs) earn a share of the collected fees.</li>
                    </ul>
                  <p>No hidden charges — all fees are displayed before you confirm a trade.</p>
                 
                </div>
              </div>
            </div>
            {/* FAQ Item 6 */}
            <div className={`border border-t-0  py-[32px] overflow-hidden ${openItem === "5" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("5")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">6</div>
                  </div>
                  <span>
                  How secure is Pagar Exchange?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "5"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "5"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>Your security is our top priority:</p>
                  <ul className="list-disc pl-10">
<li>All smart contracts are deployed on the BNB Smart Chain.</li>
<li>Advanced encryption protects your personal data.</li>
<li>KYC/AML compliance reduces fraud and illegal activity.</li>
<li>Platform audits are scheduled with trusted blockchain security firms.</li>
                  </ul>
                
                </div>
              </div>
            </div>
            {/* FAQ Item 7 */}
            <div className={`border border-t-0  py-[32px] overflow-hidden ${openItem === "6" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("6")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">7</div>
                  </div>
                  <span>
                 What is liquidity and why is it important?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "6"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "6"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>Liquidity refers to the availability of tokens in a trading pool, allowing users to swap tokens quickly
and at stable prices. Higher liquidity reduces slippage and improves the overall trading experience.</p>
                 
                </div>
              </div>
            </div>
            {/* FAQ Item 8 */}
            <div className={`border border-t-0  py-[32px] overflow-hidden ${openItem === "7" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("7")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">8</div>
                  </div>
                  <span>
                 Can I stake or farm tokens?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "7"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "7"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>Yes. Pagar Exchange offers staking and yield farming options. By locking your tokens, you can
earn additional rewards on top of your liquidity earnings.</p>
                 
                </div>
              </div>
            </div>

            {/* FAQ Item 9 */}
            <div className={`border border-t-0 py-[32px] overflow-hidden ${openItem === "8" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("8")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">9</div>
                  </div>
                  <span>
                 What is the PAGAR token?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "8"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "8"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>PAGAR is the native utility token of Pagar Exchange. It powers the ecosystem by:</p>
                 <ul className="list-disc pl-10">
                  <li>Paying platform fees at a discounted rate.</li>
                  <li>Rewarding liquidity providers, stakers, and farmers.</li>
                  <li>Allowing holders to participate in governance (voting on proposals).</li>
                 </ul>
                </div>
              </div>
            </div>
            
            {/* FAQ Item 10 */}
            <div className={`border border-t-0 rounded-b-[24px] py-[32px] overflow-hidden ${openItem === "9" ? "bg-[#f5faf6]" : "bg-white"
              }`}>
              <button
                className="w-full px-[32px] text-stone-900 lg:text-2xl text-xl font-normal flex justify-between items-center transition-colors !outline-0 text-left"
                onClick={() => toggleItem("9")}
              >
                 <div className="flex gap-3 items-center">

                  <div className="w-7 h-6 p-[5px] bg-green-950 rounded-[100px] inline-flex flex-col justify-center items-center gap-2.5">
                    <div className="self-stretch text-center justify-start text-white text-sm font-medium font-['Roobert']">10</div>
                  </div>
                  <span>
                 Do I need KYC to use Pagar Exchange?
                  </span>

                </div>
                <span className="text-5xl text-black ml-4 font-normal">
                  <CaretIcon open={openItem === "9"} />
                </span>
              </button>
              <div
                className={`px-[32px] transition-all duration-500 ease-in-out ${openItem === "9"
                  ? "max-h-[500px] opacity-100 delay-100"
                  : "max-h-0 opacity-0 delay-0"
                  } overflow-hidden`}
                style={{
                  transitionProperty: "max-height, opacity",
                }}
              >
                <div className="text-stone-900 lg:text-xl text-lg font-normal leading-normal pt-6">
                  <p>Yes. Unlike most decentralized exchanges, Pagar Exchange requires all users to complete KYC
verification. This ensures compliance with regulations and keeps the platform safe from fraud,
scams, and illicit activity.</p>
                 <ul className="list-disc pl-10">
                  <li>KYC involves uploading a government ID and a selfie</li>
                  <li>Verification usually takes only a few minutes.</li>
                  <li>Once approved, you gain full access to trading and liquidity features.</li>
                 </ul>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

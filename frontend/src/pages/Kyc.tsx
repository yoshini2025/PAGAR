import React, { useEffect, useRef, useState } from "react";
import InnerHeader from "../components/Layout/InnerHeader";
import Sidebar from "../components/Layout/Sidebar";
import Footer from "../components/Layout/Footer";
import { NavLink } from "react-router-dom";
import file from "../assets/image/inner/file.svg";
import arrow from "../assets/image/inner/arrow_1.svg";
import photo1 from "../assets/image/inner/photo1.png";
import photo2 from "../assets/image/inner/photo2.png";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface PreviewState {
  frontImage: string | null;
  backImage: string | null;
  selfieImage: string | null;
}

const Kyc: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    country: "",
    documentType: "",
    documentId: "",
  });

  const [previews, setPreviews] = useState<PreviewState>({
    frontImage: null,
    backImage: null,
    selfieImage: null,
  });

  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    frontImage: null,
    backImage: null,
    selfieImage: null,
  });

  // Cleanup previews on unmount
  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [previews]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: keyof PreviewState
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // ✅ File size validation
    if (file.size < 20 * 1024 || file.size > 1024 * 1024) {
      toast.error("File size must be between 20KB and 1MB");
      return;
    }

    // Cleanup previous URL
    if (previews[key]) URL.revokeObjectURL(previews[key]!);

    const newUrl = URL.createObjectURL(file);
    setPreviews((prev) => ({ ...prev, [key]: newUrl }));
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const clearPreview = (key: keyof PreviewState) => {
    if (previews[key]) URL.revokeObjectURL(previews[key]!);
    setPreviews((prev) => ({ ...prev, [key]: null }));
    setFiles((prev) => ({ ...prev, [key]: null }));
  };

  const handleSubmit = async () => {
    const { fullName, country, documentType, documentId } = formData;

    if (!fullName || !country || !documentType || !documentId) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!files.frontImage || !files.backImage || !files.selfieImage) {
      toast.error("Please upload all required images");
      return;
    }

    try {
      const data = new FormData();
      data.append("fullName", fullName);
      data.append("country", country);
      data.append("documentType", documentType);
      data.append("documentId", documentId);
      data.append("frontImage", files.frontImage);
      data.append("backImage", files.backImage);
      data.append("selfieImage", files.selfieImage);

      const res = await axios.post("http://localhost:8000/api/kyc", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("KYC submitted successfully!");
      console.log(res.data);

      setFormData({
        fullName: "",
        country: "",
        documentType: "",
        documentId: "",
      });
      setPreviews({
        frontImage: null,
        backImage: null,
        selfieImage: null,
      });
      setFiles({
        frontImage: null,
        backImage: null,
        selfieImage: null,
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error submitting KYC");
      console.error(error);
    }
  };

  return (
    <>
      <main className="min-h-screen bg-[#f7f6f6] w-full">
        <InnerHeader />
        <Sidebar />
        <div className="py-2 pt-4 lg:ml-64 bg-transparent">
          <ToastContainer
            position="top-center"
            autoClose={2500}
            hideProgressBar={false}
            closeOnClick
            pauseOnHover
            draggable
            theme="colored"
          />

          <div className="mt-[75px]">
            <div className="w-full p-6 bg-white min-h-[100vh] rounded-lg flex flex-col gap-4">
              {/* Header */}
              <div className="flex items-center gap-3">
                <NavLink to="/account-settings">
                  <img src={arrow} alt="Back" width={6} height={10} />
                </NavLink>
                <div className="text-[#1E1E1E] text-[16px] font-[600]">
                  KYC Verification
                </div>
              </div>

              {/* Form Inputs */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[#131217] text-[16px]">
                    Select Your Country
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    className="px-3 py-2 rounded-[12px] border border-[#ebebeb] text-[#595959] text-[16px]"
                  >
                    <option value="" disabled>
                      Select Country
                    </option>
                    <option>India</option>
                    <option>South Africa</option>
                    <option>Kenya</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#131217] text-[16px]">
                    Choose your document type
                  </label>
                  <select
                    value={formData.documentType}
                    onChange={(e) =>
                      setFormData({ ...formData, documentType: e.target.value })
                    }
                    className="px-3 py-2 rounded-[12px] border border-[#E6E6E6] text-[#595959] text-[16px]"
                  >
                    <option value="" disabled>
                      Select Document
                    </option>
                    <option>Passport</option>
                    <option>Driving License</option>
                    <option>ID Card</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#131217] text-[16px]">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Enter your Full Name"
                    className="p-3 rounded-[12px] border border-[#ebebeb]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#131217] text-[16px]">
                    Document ID Number
                  </label>
                  <input
                    type="text"
                    value={formData.documentId}
                    onChange={(e) =>
                      setFormData({ ...formData, documentId: e.target.value })
                    }
                    placeholder="Enter your ID Number"
                    className="p-3 rounded-[12px] border border-[#ebebeb]"
                  />
                </div>
              </div>

              {/* Upload Section */}
              <div className="w-full flex flex-col lg:flex-row gap-4 mt-6">
                {/* Front/Back Upload */}
                <div className="flex-1 flex flex-col gap-4">
                  {["frontImage", "backImage"].map((key) => (
                    <div
                      key={key}
                      className="h-[184px] p-3 bg-[#FBD47C]/10 rounded-[12px] border border-[#fbd47c] flex justify-center items-center relative group"
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileChange(e, key as keyof PreviewState)
                        }
                        className="opacity-0 absolute h-full w-full cursor-pointer"
                      />
                      {!previews[key as keyof PreviewState] ? (
                        <div className="flex gap-2 items-center">
                          <img src={file} alt="Upload" width={16} height={16} />
                          <span className="text-[#131217] text-[16px]">
                            Upload {key === "frontImage" ? "front" : "back"} page
                          </span>
                        </div>
                      ) : (
                        <div className="w-full h-full flex justify-center items-center relative">
                          <img
                            src={previews[key as keyof PreviewState]!}
                            alt="Preview"
                            className="h-full object-contain rounded-[8px]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              clearPreview(key as keyof PreviewState)
                            }
                            className="absolute top-2 right-2 w-6 h-6 bg-black/60 text-white rounded-full"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Selfie Upload */}
                <div className="flex-1">
                  <div className="h-[386px] p-3 bg-[#FBD47C]/10 rounded-[12px] border border-[#fbd47c] flex justify-center items-center relative group">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, "selfieImage")}
                      className="opacity-0 absolute h-full w-full cursor-pointer"
                    />
                    {!previews.selfieImage ? (
                      <div className="flex gap-2 items-center">
                        <img src={file} alt="Upload" width={16} height={16} />
                        <span className="text-[#131217] text-[16px]">
                          Upload selfie photo
                        </span>
                      </div>
                    ) : (
                      <div className="w-full h-full flex justify-center items-center relative">
                        <img
                          src={previews.selfieImage}
                          alt="Preview"
                          className="h-full object-contain rounded-[8px]"
                        />
                        <button
                          type="button"
                          onClick={() => clearPreview("selfieImage")}
                          className="absolute top-2 right-2 w-6 h-6 bg-black/60 text-white rounded-full"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Instructions */}
                <div className="lg:w-1/2 w-full self-stretch p-4 bg-[#f7f6f6] rounded-[12px] flex flex-col gap-y-5">
                  <div className="flex flex-col gap-2">
                    <div className="text-[#131217] text-sm font-medium">
                      Take a photo of your ID proof documents and ensure:
                    </div>
                    <ul className="text-[#131217]/75 text-[14px] list-disc pl-5 marker:text-[10px]">
                      <li>Bright and clear photos</li>
                      <li>All corners of the document are visible</li>
                    </ul>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <img src={photo1} alt="Example 1" width={209} height={100} />
                    <img src={photo2} alt="Example 2" width={209} height={100} />
                  </div>
                  <div className="p-3 bg-white rounded-[6px]">
                    <ul className="text-[#131217]/75 text-[14px] list-disc pl-7 marker:text-[10px]">
                      <li>Natural expression</li>
                      <li>No hats, masks, or filters</li>
                      <li>Face centered, eyes open, well-lit</li>
                      <li>File size: 20KB to 1MB</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex w-full justify-center mt-4">
                <div className="lg:w-1/4 w-full">
                  <button
                    className="w-full p-3.5 bg-[#093b16] rounded-[40px] text-white text-[17px] font-[500] hover:shadow-xl transition"
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Kyc;

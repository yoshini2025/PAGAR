import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import HomePage from "./pages/HomePage/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Kyc from "./pages/Kyc";
import { Toaster } from "react-hot-toast";
import Dashboard from "./pages/dashboard";
import VerifyOtp from "./pages/verifyotp";
import Test from "./pages/test";
import Reset from "./pages/Reset";

const App: React.FC = () => {
  return (
    <>
    
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="/*" element={<Navigate to="/home" />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="verify-otp" element={<VerifyOtp />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="kyc" element={<Kyc />} />
          <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/test" element={<Test/>} />
        <Route path="/reset" element={<Reset/>} />
        </Route>
      </Routes>
      <Toaster position="top-center" />
    </>
  );
};

export default App;

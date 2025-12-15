import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
// import LoggedInHeader from "./LoggedInHeader";
import Footer from "./Footer";

const Layout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

import React from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <section className="content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Layout;
"use client";
import React, { ReactNode } from "react";
import Header from "../header/header";
import Footer from "../footer/Footer";

interface DefaultLayoutProps {
  children?: ReactNode; // 
}

export default function DefaultLayout({ children }: DefaultLayoutProps) {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* ===== Header Start ===== */}
      <Header />
      {/* ===== Header End ===== */}

      {/* ===== Content Area Start ===== */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 2xl:p-10">
        {children}
      </div>

      {/* ===== Footer ===== */}
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}

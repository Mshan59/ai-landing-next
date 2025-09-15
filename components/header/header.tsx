"use client";

import { NextPage } from "next";
import { Search, Facebook, Share2, Twitter, Dribbble } from "lucide-react";

interface Props {}

const Header: NextPage<Props> = () => {
  return (
    <div>
      {/* <!-- header- section with navbar --> */}
      <header className="header">
        <section className="header-section bg-gradient-radial text-black w-full flex px-4">
          <div className="w-full">
            {/* <!-- navbar section --> */}
            <nav className="flex justify-around items-center py-4">
              <div className="text-2xl font-bold">
                <img
                  src="./logo.png"
                  className="h-8 w-30"
                  alt="AI Landing Logo"
                />
              </div>
              <div className="nav-itemss flex items-center space-x-6">
                <ul className="flex space-x-6">
                  <li>
                    <a href="#">Home</a>
                  </li>
                  <li>
                    <a href="#">Company</a>
                  </li>
                  <li>
                    <a href="#">Services</a>
                  </li>
                  <li>
                    <a href="#">Works</a>
                  </li>
                  <li>
                    <a href="#">Blog</a>
                  </li>
                </ul>

                <div className="search flex items-center space-x-2 ml-6">
                  <Search className="w-5 h-5 text-gray-600" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="border rounded-lg px-2 py-1"
                  />
                  <button className="bg-blue-500 text-white px-3 py-1 rounded-xl">
                    Go
                  </button>
                </div>
              </div>
            </nav>
          </div>
        </section>

        {/* Hero Section */}
        <div className="hero-section flex justify-between px-6 py-12">
          <div className="left-col max-w-xl">
            <h1 className="text-5xl font-bold">
              Revolutionizing Artificial Intelligence (AI) with Transparency
            </h1>
            <p className="mt-4">
              With the current trends in technology and the growing incorporation
              of Artificial Intelligence and Machine Learning
            </p>
            <div className="flex heading space-x-8">
              <button className="mt-6 bg-white text-black font-bold px-4 py-2 rounded-lg">
                More Detail
              </button>
              <button className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg">
                Get Started
              </button>
            </div>
          </div>

          <div className="right-col flex flex-col justify-center">
            <div className="social-icon-container flex space-x-4">
              <Facebook className="w-6 h-6 text-blue-600 cursor-pointer" />
              <Share2 className="w-6 h-6 text-red-600 cursor-pointer" />
              <Twitter className="w-6 h-6 text-sky-500 cursor-pointer" />
              <Dribbble className="w-6 h-6 text-pink-500 cursor-pointer" />
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;

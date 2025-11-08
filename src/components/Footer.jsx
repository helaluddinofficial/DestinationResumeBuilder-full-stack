import React from "react";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
    const {isDarkmode}=useTheme()
  const date = new Date().getFullYear();
  return (
    <footer className={`mt-6 p-5 items-center text-secondary ${isDarkmode? "bg-white ":"text-blue-500 bg-gray-600"}`}>
      <p className=" bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent text-center text-2xl font-bold ">
        Happy coding.. Made by DestinationCoder <span>@{date}</span>
      </p>
    </footer>
  );
};

export default Footer;

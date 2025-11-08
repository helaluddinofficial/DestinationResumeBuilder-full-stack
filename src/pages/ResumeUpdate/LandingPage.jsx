import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SignUp from "../Auth/SignUp";
import Login from "../Auth/Login";
import Modal from "../../components/Modal";
import { useTheme } from "../../context/ThemeContext";

import Header from "../../components/Header";
import Hero from "../../components/Hero";
import FeatureSection from "../../components/FeatureSection";
import Footer from "../../components/Footer";
import Background from "../../components/Background";

const LandingPage = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  // ✅ Fixed: Make handleCTA a function
  const handleCTA = () => {
    navigate("/create-resume");
  };

  return (
    <div className=" min-h-screen relative  overflow-hidden">
      {/* Header */}
      <Header
        toggleDarkMode={toggleDarkMode}
        isDarkMode={isDarkMode}
        setOpenAuthModal={setOpenAuthModal}
      />
      {/* Hero Section */}
      
      <Hero handleCTA={handleCTA} />
      {/* Features Section */}
      <FeatureSection />
      {/* <Background/> */}
      {/* Footer */}
      <Footer />
      {/* modal for login and sign up popup */}
      <Modal
        isOpen={openAuthModal}
        onClose={() => {
          setOpenAuthModal(false);
          setCurrentPage("login");
        }}
        hideHeader={false}
        title={currentPage === "login" ? "Login" : "Sign Up"}
      >
        <div>
          {currentPage === "login" && <Login setCurrentPage={setCurrentPage} setOpenAuthModal={true} />}

          {currentPage === "signup" && (
            <SignUp setCurrentPage={setCurrentPage} setOpenAuthModal={false} />
          )}
        </div>
      </Modal>

  
    </div>
  );
};

export default LandingPage;

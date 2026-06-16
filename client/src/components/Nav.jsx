import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";
import { NavItems } from "./NavItems.jsx";

function Nav() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  function handleButtonClick() {
    if (isLoggedIn) {
      navigate("/profile");
    } else {
      setIsAuthModalOpen(true);
    }
  }

  return (
    <div className="flex flex-col w-[30%] lg:w-[15%] bg-black border-r-0 overflow-hidden">
      <h1 className="inline-block p-5 text-center text-xl xl:text-2xl ml-0 mt-3 mr-2 md:mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        <div className="inline text-white">NP</div>
        <div className="text-sm xl:text-lg inline-block  mt-2 text-slate-300">
          Activity Prediction
        </div>
      </h1>
      <NavItems />
      
      {/* Profile/Login Button - positioned after nav items */}
      <div className="absolute bottom-5 left-0 right-0 px-5 w-[30%] lg:w-[15%]">
        <button
          onClick={handleButtonClick}
          className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition-colors font-medium text-sm"
        >
          {isLoggedIn ? "Edit Profile" : "Log In"}
        </button>
      </div>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

export default Nav;

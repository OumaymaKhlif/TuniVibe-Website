import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaBuilding } from "react-icons/fa";
import bgImage from "../assets/discoball-bg.jpg";

const SignupChoice = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">

       {/* Image arrière-plan */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 blur-sm"
              style={{ backgroundImage: `url(${bgImage})` }}
            />
      
            {/* Overlay */}
            <div className="absolute inset-0 bg-[#ffe3ee]/50 scale-120" />
      
      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-xl p-10 text-center">

        {/* Badge icône */}
        <div className="mx-auto mb-6 w-14 h-14 rounded-xl bg-[#ffd658] flex items-center justify-center shadow">
          <FaUser className="text-black text-xl" />
        </div>

        <h1 className="text-3xl font-bold mb-2">
          Créez votre compte
        </h1>

        <p className="text-gray-500 mb-10">
          Choisissez le type de compte qui vous correspond
        </p>

        {/* Cartes */}
        <div className="flex flex-col md:flex-row gap-6 justify-center">

          {/* PARTICIPANT */}
          <div
            onClick={() => navigate("/signup/participant")}
            className="group cursor-pointer bg-[#fff1f6] hover:bg-white
                       border border-transparent hover:border-[#ffd658]
                       rounded-2xl p-8 w-full md:w-80
                       shadow-md hover:shadow-xl transition-all"
          >
            <div className="mx-auto mb-4 w-14 h-14 rounded-xl bg-[#ffd658]
                            flex items-center justify-center shadow">
              <FaUser className="text-black text-2xl" />
            </div>

            <h2 className="text-xl font-bold mb-2">
              Participant
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed">
              Découvrez, réservez et participez aux meilleurs événements
            </p>
          </div>

          {/* ORGANISATEUR */}
          <div
            onClick={() => navigate("/signup/organisateur")}
            className="group cursor-pointer bg-[#fff1f6] hover:bg-white
                       border border-transparent hover:border-[#ffd658]
                       rounded-2xl p-8 w-full md:w-80
                       shadow-md hover:shadow-xl transition-all"
          >
            <div className="mx-auto mb-4 w-14 h-14 rounded-xl bg-[#ffd658]
                            flex items-center justify-center shadow">
              <FaBuilding className="text-black text-2xl" />
            </div>

            <h2 className="text-xl font-bold mb-2">
              Organisateur
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed">
              Créez, gérez et promouvez vos propres événements
            </p>
          </div>

        </div>

        {/* Lien retour */}
        <p className="mt-10 text-gray-500 text-sm">
          Vous avez déjà un compte ?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#ffd658] font-semibold cursor-pointer"
          >
            Se connecter
          </span>
        </p>

      </div>
    </div>
  );
};

export default SignupChoice;

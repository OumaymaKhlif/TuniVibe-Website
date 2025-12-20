import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import authService from "../services/authService";
import { User } from "lucide-react";
import bgImage from "../assets/discoball-bg.jpg"; // 👉 image de fond

const SignupForm = () => {
  const { role } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    motDePasse: "",
    telephone: "",
    organisation: "",
    role: role.toUpperCase()
  });

  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 🔍 Vérifier si l’email existe déjà
      const users = await authService.getAllUsers();
      const emailExists = users.some(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase()
      );

      if (emailExists) {
        setError("Cet email est déjà utilisé. Veuillez en choisir un autre.");
        return;
      }
      // ✅ Vérification email professionnel pour les organisateurs
    if (role === "organisateur") {
      const organisation = formData.organisation.trim().toLowerCase();
      const email = formData.email.trim().toLowerCase();

      if (!email.includes(`@${organisation}.`)) {
        setError(`L'email doit être un email professionnel de l'organisation (${organisation}).`);
        return;
      }
    }

      // ✅ Inscription
      await authService.signup(formData);
      navigate("/login");
    } catch (err) {
      setError("Erreur lors de l’inscription. Veuillez réessayer.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">

      {/* Image arrière-plan */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 blur-sm"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#ffe3ee]/50 scale-120" />

      {/* Formulaire */}
      <div className="relative bg-white w-full max-w-xl rounded-2xl shadow-xl p-10 z-10">

        {/* Icon */}
        <div className="mx-auto mb-6 w-14 h-14 rounded-xl bg-[#ffd658] flex items-center justify-center shadow">
          <User className="text-black" />
        </div>

        <h1 className="text-3xl font-bold text-center mb-2">
          Inscription {role === "participant" ? "Participant" : "Organisateur"}
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Rejoignez TuniVibe et vivez l’expérience
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Prénom et Nom sur la même ligne */}
          <div className="flex gap-4">
            <input
              className="flex-1 rounded-xl bg-[#fff1f6] px-4 py-3 outline-none"
              name="prenom"
              placeholder="Prénom"
              onChange={handleChange}
              required
            />
            <input
              className="flex-1 rounded-xl bg-[#fff1f6] px-4 py-3 outline-none"
              name="nom"
              placeholder="Nom"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <input
            type="email"
            className="w-full rounded-xl bg-[#fff1f6] px-4 py-3 outline-none"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          {/* Téléphone */}
          <input
            type="tel"
            className="w-full rounded-xl bg-[#fff1f6] px-4 py-3 outline-none"
            name="telephone"
            placeholder="Téléphone"
            onChange={handleChange}
            required
          />

          {/* Mot de passe */}
          <input
            type="password"
            className="w-full rounded-xl bg-[#fff1f6] px-4 py-3 outline-none"
            name="motDePasse"
            placeholder="Mot de passe"
            onChange={handleChange}
            required
          />

          {/* Organisation (si organisateur) */}
          {role === "organisateur" && (
            <input
              className="w-full rounded-xl bg-[#fff1f6] px-4 py-3 outline-none"
              name="organisation"
              placeholder="Organisation"
              onChange={handleChange}
              required
            />
          )}

          {/* Erreur */}
          {error && (
            <p className="text-red-500 text-sm text-center">
              {error}
            </p>
          )}

          {/* Bouton */}
          <button
            type="submit"
            className="w-full bg-[#ffd658] py-3 rounded-xl font-bold hover:brightness-95 transition"
          >
            Créer mon compte
          </button>
          {/* Changer le type de compte */}
          <p
            className="text-center text-gray-500 cursor-pointer text-sm mt-4 hover:text-gray-900 transition-colors"
            onClick={() => navigate("/signup")}
          >
            ← Changer le type de compte
          </p>
          {/* Séparateur */}
          <p className="text-center text-gray-400 mt-2">-- ou --</p>

          {/* Lien retour */}
          <p className="mt-4 text-gray-500 text-sm text-center">
            Vous avez déjà un compte ?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-[#ffd658] font-semibold cursor-pointer"
            >
              Se connecter
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default SignupForm;

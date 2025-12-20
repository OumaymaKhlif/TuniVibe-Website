import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";
import { Mail, Lock, Sparkles } from "lucide-react";
import bgImage from "../assets/discoball-bg.jpg"; // 👉 image de fond

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const allUsers = await authService.getAllUsers();
      const userByEmail = allUsers.find((u) => u.email === email);

      if (!userByEmail) {
        setError("Aucun compte trouvé avec cet email.");
        return;
      }

      if (userByEmail.motDePasse !== password) {
        setError("Mot de passe incorrect.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(userByEmail));

      const role = userByEmail.role?.toUpperCase();
      role === "ADMIN" ? navigate("/admin/dashboard") : navigate("/");
    } catch {
      setError("Erreur serveur. Veuillez réessayer.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">

      {/* 🌆 Image arrière-plan floutée */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 blur-sm"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* 🎨 Overlay doux */}
      <div className="absolute inset-0 bg-[#ffe3ee]/50" />

      {/* 🧾 Carte Login */}
      <div className="relative z-10 bg-white w-full max-w-md rounded-2xl shadow-xl p-10 text-center">

        {/* Icône */}
        <div className="mx-auto mb-6 w-14 h-14 rounded-xl bg-[#ffd658] flex items-center justify-center shadow">
          <Sparkles className="text-black" />
        </div>

        <h1 className="text-3xl font-bold mb-2">Bienvenue</h1>
        <p className="text-gray-500 mb-8">
          Entrez dans l’univers de vos expériences événementielles
        </p>

        <form onSubmit={handleLogin} className="space-y-5 text-left">

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="mt-1 flex items-center gap-3 bg-[#fff1f6] rounded-xl px-4 py-3">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent outline-none w-full"
                required
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div>
            <label className="text-sm font-medium">Mot de passe</label>
            <div className="mt-1 flex items-center gap-3 bg-[#fff1f6] rounded-xl px-4 py-3">
              <Lock size={18} className="text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent outline-none w-full"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#ffd658] py-3 rounded-xl font-bold text-gray-900
                       hover:brightness-95 transition"
          >
            Se connecter
          </button>
        </form>

        <p className="mt-8 text-gray-500 text-sm">
          Première visite ?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-[#ffd658] font-semibold cursor-pointer"
          >
            Créer un compte
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

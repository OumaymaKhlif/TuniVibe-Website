import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import eventService from "../services/eventService";
import reservationService from "../services/reservationService";
import { FaUser, FaEnvelope, FaPhone, FaHome } from "react-icons/fa";

const PaymentForm = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const tickets = parseInt(searchParams.get("tickets") || "1");
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    nom: user?.nom || "",
    prenom: user?.prenom || "",
    email: user?.email || "",
    tel: user?.telephone || "",
    adresse: "",
    modePaiement: "carte",
  });

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const ev = await eventService.getEventById(id);
        setEvent(ev);
      } catch (err) {
        console.error("Erreur chargement événement :", err);
      }
    };
    loadEvent();
  }, [id]);

  const total = event ? event.prixTicket * tickets : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nom || !form.prenom || !form.email || !form.tel) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (!user) {
      alert("Vous devez être connecté pour réserver.");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const reservation = {
        userId: user.id,
        eventId: event.id,
        nbTickets: tickets,
        total: total,
        nom: form.nom,
        prenom: form.prenom,
        email: form.email,
        tel: form.tel,
        adresse: form.adresse,
        modePaiement: form.modePaiement,
      };

      await reservationService.createReservation(reservation);

      navigate("/voucher", {
        state: { form, event, tickets, total, reservation },
      });
    } catch (err) {
      console.error("Erreur réservation :", err);
      alert("Erreur lors de la réservation : " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!event) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow mb-10">
      <h2 className="text-2xl font-bold mb-2">Paiement - {event.titre}</h2>
      <p className="text-gray-500 mb-6">Complétez vos informations pour finaliser la réservation</p>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Nom et Prénom sur la même ligne */}
        <div className="flex gap-4">
          <div className="flex items-center bg-[#fff1f6] rounded-xl border border-gray-400 px-4 py-2 w-full">
            <FaUser className="text-gray-500 mr-2" />
            <input
              type="text"
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              placeholder="Prénom"
              className="w-full outline-none bg-transparent"
              required
            />
          </div>
          <div className="flex items-center bg-[#fff1f6] rounded-xl border px-4 py-2 w-full">
            <FaUser className="text-gray-500 mr-2" />
            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Nom"
              className="w-full outline-none bg-transparent"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center bg-[#fff1f6] rounded-xl border border-gray-400 px-4 py-2">
          <FaEnvelope className="text-gray-500 mr-2" />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full outline-none bg-transparent"
            required
          />
        </div>

        {/* Téléphone */}
        <div className="flex items-center bg-[#fff1f6] rounded-xl border border-gray-400 px-4 py-2">
          <FaPhone className="text-gray-500 mr-2" />
          <input
            type="text"
            name="tel"
            value={form.tel}
            onChange={handleChange}
            placeholder="Téléphone"
            className="w-full outline-none bg-transparent"
            required
          />
        </div>

        {/* Adresse */}
        <div className="flex items-center bg-[#fff1f6] rounded-xl border border-gray-400 px-4 py-2">
          <FaHome className="text-gray-500 mr-2" />
          <input
            type="text"
            name="adresse"
            value={form.adresse}
            onChange={handleChange}
            placeholder="Adresse"
            className="w-full outline-none bg-transparent"
          />
        </div>

        {/* Mode de paiement */}
        <select
          name="modePaiement"
          value={form.modePaiement}
          onChange={handleChange}
          className="w-full border border-gray-400 rounded-xl p-2 bg-white custom-select"
        >
          <option value="carte" >Carte bancaire</option>
          <option value="paypal">PayPal</option>
          <option value="cash">Paiement sur place</option>
        </select>


        <p className="text-lg font-semibold mt-4 text-left ml-2">Total à payer : {total} DT</p>

        <div className="flex gap-4 mt-6">
          <button
            type="submit"
            className="bg-[#ffd658] px-10 py-2 rounded-xl font-medium hover:scale-105"
            disabled={loading}
          >
            {loading ? "Réservation en cours..." : "Valider ma réservation"}
          </button>
          <button
            type="button"
            className="bg-white font-medium px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:text-gray-900 transition-colors"

            onClick={() => navigate("/")}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;

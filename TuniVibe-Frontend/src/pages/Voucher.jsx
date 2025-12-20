import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import { FaCheckCircle, FaTicketAlt, FaCalendarAlt, FaMapMarkerAlt, FaHome, FaDownload } from "react-icons/fa";

const Voucher = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [qrDataUrl, setQrDataUrl] = useState("");
  const voucherRef = useRef(null);

  useEffect(() => {
    if (!state) navigate("/");
  }, [state, navigate]);

  if (!state) return null;

  const { form, event, tickets, total } = state;

  // Générer QR code
  useEffect(() => {
    const generateQR = async () => {
      try {
        const qrValue = `TuniVibe-${form.email}-${event.id}`;
        const url = await QRCode.toDataURL(qrValue);
        setQrDataUrl(url);
      } catch (err) {
        console.error("Erreur QR code:", err);
      }
    };
    generateQR();
  }, [form, event]);

  const handlePrint = () => {
    if (!voucherRef.current) return;
    const printContents = voucherRef.current.innerHTML;
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  // Nombre aléatoire de tickets entre 111 et 256
  const randomTickets = Math.floor(Math.random() * (256 - 111 + 1)) + 111;

  return (
    <div className="max-w-xl mx-auto mt-10">

      {/* ✅ Message Réservation confirmée */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <FaCheckCircle className="text-green-500 text-3xl" />
          <h2 className="text-2xl font-semibold text-gray-900">Réservation Confirmée</h2>
        </div>
        <p className="text-gray-500 text-sm">Votre voucher a été généré avec succès</p>
      </div>

      {/* Voucher */}
      <div ref={voucherRef} className="bg-white p-6 rounded-2xl shadow-lg mb-10">
        {/* Titre Voucher */}
        <div className="flex items-center gap-3 mb-2">
          <FaTicketAlt className="text-[#ffd658] text-3xl" /> {/* Icône plus grande */}
          <h3 className="text-2xl font-semibold text-gray-900 text-left">Voucher de réservation</h3>
        </div>


        {/* Nombre de tickets aléatoire */}
        <p className="text-xs text-gray-500 text-right mb-2">N° Ticket : {randomTickets}</p>

        {/* Trait de séparation */}
        <div className="border-t-2 border-[#ffd658] mb-4"></div>

        {/* Infos utilisateur */}
        <div className="text-gray-800 mb-3 text-left space-y-2 mb-5">
          <p><strong>Nom & Prénom :</strong> {form.nom} {form.prenom}</p>
          <p><strong>Email :</strong> {form.email}</p>
          <p><strong>Téléphone :</strong> {form.tel}</p>
        </div>

        {/* Infos événement */}
        <div className="mb-4 text-center">
          <h4 className="text-gray-900 font-semibold text-lg mb-1">{event.titre}</h4>
          <div className="flex items-center justify-center gap-4 text-gray-700">
            <div className="flex items-center gap-1">
              <FaCalendarAlt className="text-[#ffd658]" /> {new Date(event.date).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1">
              <FaMapMarkerAlt className="text-[#ffd658]" /> {event.ville}
            </div>
          </div>
        </div>

        {/* Tableau tickets / total */}
        <div className="grid grid-cols-2 text-gray-800 mb-4 text-center">
          <div>
            <p className="font-semibold">Tickets</p>
            <p>{tickets}</p>
          </div>
          <div>
            <p className="font-semibold">Total</p>
            <p>{total} DT</p>
          </div>
        </div>

        {/* QR code */}
        {qrDataUrl && (
          <div className="flex flex-col items-center mb-4">
            <img src={qrDataUrl} alt="QR Code du voucher" className="rounded-lg mb-1" />
            <span className="text-xs text-gray-500">Référence : TuniVibe-2025</span>
            <p className="text-xs text-gray-500 mt-1">Présentez ce QR code à l'entrée de l'événement</p>
          </div>
        )}
      </div>

      {/* Bouton télécharger / imprimer et retour à l'accueil */}
      <div className="flex flex-col items-center w-full max-w-xs mx-auto mb-6">
        <button
          onClick={handlePrint}
          className="bg-[#ffd658] hover:scale-105 flex items-center justify-center gap-2 text-gray-900 font-medium px-5 py-2 rounded-xl transition w-full"
        >
          <FaDownload /> Télécharger / Imprimer
        </button>

        {/* Lien retour */}
        <p
          onClick={() => navigate("/")}
          className="mt-4 cursor-pointer text-gray-700 border border-gray-700 hover:text-gray-900 flex items-center justify-center gap-2 text-base font-medium w-full py-2 rounded-xl"
        >
          <FaHome /> Retour à l'accueil
        </p>
      </div>

    </div>
  );
};

export default Voucher;

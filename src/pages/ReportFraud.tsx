import { useState } from "react";
import Header from "@/components/landing/Header";

export default function ReportFraud() {
  const [impostorDetails, setImpostorDetails] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [comments, setComments] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!impostorDetails || !contactInfo || !comments) {
      setMessage("Debe completar todos los campos.");
      return;
    }

    setLoading(true);
    setMessage("Enviando reporte...");

    try {
      const response = await fetch("https://examenfinalbackend-production-6060.up.railway.app/api/Fraud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ impostorDetails, contactInfo, comments }),
      });

      if (!response.ok) {
        setMessage("Error al registrar el reporte.");
        return;
      }

      setMessage("Reporte registrado correctamente.");
      setImpostorDetails("");
      setContactInfo("");
      setComments("");
    } catch {
      setMessage("No se pudo conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111820] text-white">
      <Header />

      <main className="min-h-[calc(100vh-90px)] bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.18),transparent_35%),linear-gradient(135deg,#111820,#1f2933)] px-6 py-16">
        <section className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
              LABCIBE-UNA
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
              Reportar intento de fraude
            </h1>

            <p className="max-w-xl text-lg leading-8 text-gray-300">
              Complete el formulario con los detalles del caso. La información
              registrada será almacenada para su revisión y seguimiento.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-gray-300">
              <strong className="text-white">Importante:</strong> incluya el
              medio de contacto utilizado por el impostor, como número de
              teléfono, correo electrónico o usuario de red social.
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white p-8 text-gray-900 shadow-2xl"
          >
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Datos del reporte
            </h2>

            <label className="mb-2 block font-semibold">
              Detalles del impostor
            </label>
            <textarea
              className="mb-5 h-28 w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-cyan-600"
              placeholder="Describa cómo se presentó el impostor"
              value={impostorDetails}
              onChange={(e) => setImpostorDetails(e.target.value)}
            />

            <label className="mb-2 block font-semibold">
              Número, correo o usuario
            </label>
            <input
              className="mb-5 w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-cyan-600"
              placeholder="Ejemplo: correo, teléfono o usuario"
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
            />

            <label className="mb-2 block font-semibold">
              Comentarios del caso
            </label>
            <textarea
              className="mb-6 h-28 w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-cyan-600"
              placeholder="Explique brevemente lo ocurrido"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#111820] px-6 py-4 font-bold text-white transition hover:bg-black disabled:bg-gray-400"
            >
              {loading ? "Enviando reporte..." : "Enviar reporte"}
            </button>

            {message && (
              <p className="mt-5 rounded-xl bg-gray-100 p-4 text-center font-medium text-gray-800">
                {message}
              </p>
            )}
          </form>
        </section>
      </main>
    </div>
  );
}

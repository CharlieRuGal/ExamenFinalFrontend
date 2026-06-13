import { useEffect, useState } from "react";
import Header from "@/components/landing/Header";

interface FraudReport {
  id: number;
  impostorDetails: string;
  contactInfo: string;
  comments: string;
  createdAt: string;
}

export default function Reports() {
  const [reports, setReports] = useState<FraudReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://examenfinalbackend-production-6060.up.railway.app/api/Fraud")
      .then((response) => response.json())
      .then((data) => {
        setReports(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#111820] text-white">
      <Header />

      <main className="bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.18),transparent_35%),linear-gradient(135deg,#111820,#1f2933)] px-6 py-16">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
              LABCIBE-UNA
            </p>

            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Reportes Registrados
            </h1>

            <p className="mx-auto max-w-3xl text-lg text-gray-300">
              Consulte los reportes de fraude almacenados en la plataforma.
            </p>
          </div>

          {loading ? (
            <div className="text-center text-xl">
              Cargando reportes...
            </div>
          ) : reports.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
              No existen reportes registrados.
            </div>
          ) : (
            <div className="grid gap-6">
              {reports
                .slice()
                .reverse()
                .map((report) => (
                  <div
                    key={report.id}
                    className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-cyan-500"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-2xl font-bold">
                        Reporte #{report.id}
                      </h2>

                      <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="mb-1 text-sm uppercase tracking-wide text-cyan-300">
                          Impostor
                        </p>

                        <p className="text-gray-200">
                          {report.impostorDetails}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 text-sm uppercase tracking-wide text-cyan-300">
                          Contacto
                        </p>

                        <p className="text-gray-200">
                          {report.contactInfo}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1 text-sm uppercase tracking-wide text-cyan-300">
                          Comentarios
                        </p>

                        <p className="text-gray-200">
                          {report.comments}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

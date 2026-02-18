"use client";

import { useModal } from "@/components/providers/ModalProvider";

export function Hero() {
  const { openModal } = useModal();

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-brand-100/40 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm text-brand-700">
            <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
            Próximamente para asesorías del País Vasco
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl text-balance">
            Findex cruza las subvenciones activas con la cartera de tus clientes
            y te muestra{" "}
            <span className="text-brand-600">
              solo las que realmente aplican.
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 sm:text-xl max-w-2xl mx-auto text-balance">
            Crea el perfil de cada empresa y recibe alertas personalizadas sin
            revisar boletines cada semana.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={openModal}
              className="rounded-lg bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/20 w-full sm:w-auto"
            >
              Solicitar acceso anticipado
            </button>
            <a
              href="#como-funciona"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-600 w-full sm:w-auto justify-center"
            >
              Ver cómo funciona
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                />
              </svg>
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Sin compromiso. Te avisamos cuando esté listo.
          </p>
        </div>
      </div>
    </section>
  );
}

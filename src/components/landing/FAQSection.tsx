"use client";

import { useState } from "react";

const faqs = [
  {
    question: "¿Cuándo estará disponible Findex?",
    answer:
      "Estamos desarrollando el MVP y esperamos lanzar la primera versión en los próximos meses. Si solicitas acceso anticipado, serás de los primeros en probarlo.",
  },
  {
    question: "¿Qué subvenciones cubre Findex?",
    answer:
      "En la primera versión nos centramos en todas las subvenciones y ayudas públicas del País Vasco: Gobierno Vasco, diputaciones forales (Álava, Bizkaia, Gipuzkoa) y principales organismos autonómicos.",
  },
  {
    question: "¿Findex tramita las subvenciones?",
    answer:
      "No. Findex es una herramienta de monitorización y centralización de información. Te ayudamos a encontrar y seguir convocatorias, pero la tramitación la realizas tú como asesor.",
  },
  {
    question: "¿Cuánto costará?",
    answer:
      "Aún estamos definiendo los planes de precios. Los usuarios que se registren en acceso anticipado tendrán condiciones especiales de lanzamiento.",
  },
  {
    question:
      "¿Puedo usarlo si mi asesoría está fuera del País Vasco?",
    answer:
      "Actualmente Findex se centra en subvenciones del País Vasco. Si asesoras empresas con sede o actividad en Euskadi, puedes beneficiarte independientemente de dónde esté tu asesoría.",
  },
  {
    question: "¿Cómo se actualiza la información?",
    answer:
      "Findex monitoriza diariamente las fuentes oficiales y actualiza automáticamente el estado, plazos y detalles de cada convocatoria.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold text-brand-600 mb-3">
            Preguntas frecuentes
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Resolvemos tus dudas
          </h2>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-slate-200">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-start justify-between text-left gap-4"
              >
                <span className="text-base font-medium text-slate-900">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 mt-1">
                  <svg
                    className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i
                    ? "max-h-96 opacity-100 mt-3"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

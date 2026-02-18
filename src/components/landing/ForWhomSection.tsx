"use client";

import { useModal } from "@/components/providers/ModalProvider";

export function ForWhomSection() {
  const { openModal } = useModal();

  const audiences = [
    {
      title: "Asesorías y gestorías",
      description:
        "Que gestionan decenas o cientos de empresas y necesitan estar al día de cada convocatoria aplicable.",
      highlight: "Ideal si gestionas +10 empresas",
    },
    {
      title: "Consultoras de subvenciones",
      description:
        "Especializadas en tramitar ayudas que necesitan una fuente fiable y actualizada de convocatorias.",
      highlight: "Ahorra hasta 10h/semana",
    },
    {
      title: "Despachos profesionales",
      description:
        "Que ofrecen servicios integrales y quieren añadir valor con un seguimiento proactivo de ayudas.",
      highlight: "Diferénciate de la competencia",
    },
  ];

  return (
    <section id="para-quien" className="py-20 sm:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold text-brand-600 mb-3">
            Para quién es
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Diseñado para profesionales que asesoran empresas
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Si tu trabajo implica gestionar ayudas y subvenciones para
            terceros, Findex es para ti.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {audiences.map((audience, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-slate-200 p-8 flex flex-col"
            >
              <div className="mb-4 inline-flex self-start rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {audience.highlight}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                {audience.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">
                {audience.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={openModal}
            className="rounded-lg bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/20"
          >
            Solicitar acceso anticipado
          </button>
        </div>
      </div>
    </section>
  );
}

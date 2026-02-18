"use client";

import { useModal } from "@/components/providers/ModalProvider";

export function CTASection() {
  const { openModal } = useModal();

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-950 px-8 py-16 sm:px-16 sm:py-24 text-center">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-800/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-700/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl text-balance">
              No pierdas más tiempo buscando subvenciones
            </h2>
            <p className="mt-4 text-lg text-brand-200">
              Únete a las asesorías que ya han solicitado acceso anticipado y
              sé de los primeros en usar Findex cuando lancemos.
            </p>
            <div className="mt-10">
              <button
                onClick={openModal}
                className="rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-brand-950 transition-all hover:bg-brand-50 hover:shadow-xl"
              >
                Solicitar acceso anticipado
              </button>
            </div>
            <p className="mt-4 text-sm text-brand-300">
              Acceso gratuito durante la fase beta. Sin tarjeta de crédito.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

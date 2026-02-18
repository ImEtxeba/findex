export function SolutionSection() {
  const features = [
    "Todas las subvenciones del País Vasco en un solo lugar",
    "Alertas automáticas de nuevas convocatorias",
    "Filtros por sector, cuantía y organismo",
    "Control de plazos y estados de cada ayuda",
    "Diseñado específicamente para asesorías",
  ];

  return (
    <section id="solucion" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold text-brand-600 mb-3">
              La solución
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl text-balance">
              Tu centro de control de subvenciones
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Findex monitoriza automáticamente todas las convocatorias activas
              del País Vasco y te avisa cuando hay algo relevante para tus
              clientes. Sin búsquedas manuales, sin perder oportunidades.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 border border-brand-200/50 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 shadow-lg shadow-brand-600/20">
                  <svg
                    className="h-8 w-8 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
                    />
                  </svg>
                </div>
                <p className="text-lg font-semibold text-brand-900">
                  Panel de control
                </p>
                <p className="text-sm text-brand-700 mt-1">
                  Vista previa próximamente
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-brand-200/30 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

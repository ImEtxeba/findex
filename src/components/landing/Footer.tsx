export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600">
              <span className="text-xs font-bold text-white">F</span>
            </div>
            <span className="text-base font-bold text-slate-900">
              Findex
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a
              href="#"
              className="hover:text-slate-700 transition-colors"
            >
              Aviso legal
            </a>
            <a
              href="#"
              className="hover:text-slate-700 transition-colors"
            >
              Política de privacidad
            </a>
            <a
              href="#"
              className="hover:text-slate-700 transition-colors"
            >
              Contacto
            </a>
          </div>

          <p className="text-sm text-slate-400">
            &copy; {currentYear} Findex. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

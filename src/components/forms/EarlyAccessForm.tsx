"use client";

import { useState } from "react";
import { leadSchema } from "@/lib/validations";
import type { LeadFormData, ApiResponse } from "@/types";

export function EarlyAccessForm() {
  const [formData, setFormData] = useState<LeadFormData>({
    name: "",
    company: "",
    email: "",
    clients_count: 0,
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const validateField = (
    field: keyof LeadFormData,
    value: string | number
  ) => {
    const partial = { ...formData, [field]: value };
    const result = leadSchema.safeParse(partial);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const fieldError = fieldErrors[field];
      if (fieldError && fieldError.length > 0) {
        setErrors((prev) => ({ ...prev, [field]: fieldError[0] }));
      } else {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleChange = (field: keyof LeadFormData, value: string) => {
    setFormData((prev) => {
      if (field === "clients_count") {
        return {
          ...prev,
          clients_count: value === "" ? 0 : parseInt(value, 10) || 0,
        };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleBlur = (field: keyof LeadFormData) => {
    validateField(
      field,
      formData[field] as string | number
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerMessage("");

    const result = leadSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const flatErrors: Record<string, string> = {};
      for (const [key, messages] of Object.entries(fieldErrors)) {
        if (messages && messages.length > 0) {
          flatErrors[key] = messages[0];
        }
      }
      setErrors(flatErrors);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      const data: ApiResponse = await response.json();

      if (data.success) {
        setStatus("success");
        setServerMessage(data.message);
        setFormData({
          name: "",
          company: "",
          email: "",
          clients_count: 0,
          message: "",
        });
      } else {
        setStatus("error");
        setServerMessage(data.message);
        if (data.errors) {
          const flatErrors: Record<string, string> = {};
          for (const [key, messages] of Object.entries(data.errors)) {
            if (messages && messages.length > 0) {
              flatErrors[key] = messages[0];
            }
          }
          setErrors(flatErrors);
        }
      }
    } catch {
      setStatus("error");
      setServerMessage(
        "Error de conexión. Comprueba tu conexión a internet."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          ¡Solicitud enviada!
        </h3>
        <p className="text-slate-600">{serverMessage}</p>
      </div>
    );
  }

  const inputClasses = (field: string) =>
    `w-full rounded-lg border px-4 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 ${
      errors[field]
        ? "border-red-300 bg-red-50"
        : "border-slate-300 bg-white"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {status === "error" && serverMessage && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          {serverMessage}
        </div>
      )}

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Nombre *
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          onBlur={() => handleBlur("name")}
          placeholder="Tu nombre completo"
          className={inputClasses("name")}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600">{errors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Empresa *
        </label>
        <input
          id="company"
          type="text"
          value={formData.company}
          onChange={(e) => handleChange("company", e.target.value)}
          onBlur={() => handleBlur("company")}
          placeholder="Nombre de tu asesoría"
          className={inputClasses("company")}
        />
        {errors.company && (
          <p className="mt-1 text-xs text-red-600">{errors.company}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Email *
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          placeholder="tu@empresa.com"
          className={inputClasses("email")}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="clients_count"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          N.º de empresas que gestionas *
        </label>
        <input
          id="clients_count"
          type="number"
          min={1}
          value={formData.clients_count === 0 ? "" : formData.clients_count}
          onChange={(e) => handleChange("clients_count", e.target.value)}
          onBlur={() => handleBlur("clients_count")}
          placeholder="Ej: 50"
          className={inputClasses("clients_count")}
        />
        {errors.clients_count && (
          <p className="mt-1 text-xs text-red-600">{errors.clients_count}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Mensaje{" "}
          <span className="text-slate-400 font-normal">(opcional)</span>
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          placeholder="¿Algo que quieras contarnos?"
          rows={3}
          className={`${inputClasses("message")} resize-none`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Enviando...
          </span>
        ) : (
          "Solicitar acceso anticipado"
        )}
      </button>

      <p className="text-xs text-slate-500 text-center">
        Al enviar aceptas que contactemos contigo. Sin spam, lo prometemos.
      </p>
    </form>
  );
}

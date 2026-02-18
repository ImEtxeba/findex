import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede superar los 100 caracteres"),
  company: z
    .string()
    .min(2, "El nombre de la empresa debe tener al menos 2 caracteres")
    .max(200, "El nombre de la empresa no puede superar los 200 caracteres"),
  email: z.string().email("Introduce un email válido"),
  clients_count: z
    .number({ invalid_type_error: "Introduce un número válido" })
    .int("Debe ser un número entero")
    .min(1, "Debe gestionar al menos 1 empresa")
    .max(10000, "El número no puede superar 10.000"),
  message: z
    .string()
    .max(1000, "El mensaje no puede superar los 1000 caracteres")
    .optional()
    .or(z.literal("")),
});

export type LeadSchemaType = z.infer<typeof leadSchema>;

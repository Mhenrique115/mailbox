import { z } from "zod";

export const createContactSchema = z.object({
  code: z.string().trim().min(1, "Código é obrigatório"),
  name: z.string().trim().min(1, "Nome é obrigatório"),
  email: z.string().trim().email("E-mail inválido"),
  teamId: z.string().trim().min(1).optional(),
  active: z.boolean().optional()
});

export const updateContactSchema = createContactSchema.partial();

export const listContactsSchema = z.object({
  q: z.string().optional(),
  teamId: z.string().optional(),
  active: z
    .enum(["true", "false"])
    .optional()
    .transform((value) => (value === undefined ? undefined : value === "true"))
});

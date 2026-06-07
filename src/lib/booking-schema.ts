import { z } from "zod";

export const serviceStepSchema = z.object({
  service: z.string().min(1, "Please select a service"),
  doctor: z.string().min(1, "Please select a doctor"),
});

export const scheduleStepSchema = z.object({
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time slot"),
});

export const patientStepSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(8, "Phone number must be at least 8 digits")
    .regex(/^[+]?[\d\s-]+$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  dob: z.string().min(1, "Please enter your date of birth"),
  gender: z.string().min(1, "Please select your gender"),
  notes: z.string().min(5, "Please briefly describe your reason for visit"),
});

export const confirmStepSchema = z.object({
  payment: z.string().min(1, "Please select a payment method"),
});

export type ServiceStepData = z.infer<typeof serviceStepSchema>;
export type ScheduleStepData = z.infer<typeof scheduleStepSchema>;
export type PatientStepData = z.infer<typeof patientStepSchema>;
export type ConfirmStepData = z.infer<typeof confirmStepSchema>;

/**
 * Validate a specific booking step. Returns `true` if valid, or an array of error messages.
 */
export function validateStep(step: number, data: Record<string, string>): true | string[] {
  const schemas = [serviceStepSchema, scheduleStepSchema, patientStepSchema, confirmStepSchema];
  const schema = schemas[step];
  if (!schema) return true;

  const result = schema.safeParse(data);
  if (result.success) return true;

  return result.error.errors.map((e) => e.message);
}

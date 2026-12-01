
import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

const studentSchema = z.object({
  name: z
    .string()
    .min(4, "must be 4 characters")
    .max(20, "maximum 20 characters")
    .trim()
    .regex(/^[A-Za-z .]+$/, "only letters, space and dot are allowed")
    .transform(clean),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email")
    .transform(clean),

  age: z.coerce
    .number({ message: "age must be a number" })
    .int("age must be a whole number")
    .min(18, "age must be at least 18")
    .max(60, "age should not exceed 60"),

  course: z.enum(["CSE", "IT", "ECE", "MECH", "CSBS"], {
    message: "select a course",
  }),
});

export default studentSchema;

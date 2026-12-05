/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This file holds the Zod rules for the log-in and sign-up form.
 * Its inputs are the email and password the user types.
 * It checks that the email looks like an email address
 * and that the password is at least 6 characters, which is Supabase's minimum.
 * The output is loginSchema, used by LoginForm through zodResolver.
 */

import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(6, "The password must be at least 6 characters."),
});

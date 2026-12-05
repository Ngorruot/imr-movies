/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This file creates the connection to the IMR Supabase database.
 * Its inputs are the project URL and publishable key, read from .env.local
 * as NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.
 * supabase is the plain client, used for logging in and for reading the movie list.
 * supabaseAs(authHeader) makes a client that asks the database as the logged-in user,
 * so the row level security policies know who is asking.
 * The output is these two clients, shared by the whole website.
 */

import { createClient } from "@supabase/supabase-js";

// Connection details from .env.local (or the Vercel project settings)
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Plain client: no user attached
export const supabase = createClient(url, key);

// Client that sends the user's access token with every request it makes
export const supabaseAs = (authHeader) =>
  createClient(url, key, {
    global: { headers: { Authorization: authHeader } },
  });

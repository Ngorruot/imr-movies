/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This API route answers /api/profile with the logged-in user's role.
 * Its input is the Authorization header ("Bearer " + the access token).
 * Without the header it answers 401; with it, it asks the database as that user,
 * and the profiles policy only lets each user read their own row.
 * The output is { role: "admin" } or { role: "viewer" } as JSON.
 */

import { supabaseAs } from "@/lib/supabase";

// GET /api/profile: the role of whoever sent the token
export const GET = async (request) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return Response.json({ error: "Log in first." }, { status: 401 });
  }

  const { data, error } = await supabaseAs(authHeader)
    .from("profiles")
    .select("role")
    .maybeSingle();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  // No profile row found: treat the user as a viewer (the safe choice)
  return Response.json({ role: data ? data.role : "viewer" });
};

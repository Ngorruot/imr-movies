"use client";

/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This component keeps track of who is logged in, for every page of the website.
 * Its input is the page content (children), which the layout wraps in it.
 * It listens to Supabase for log-in and log-out events and keeps the session in state,
 * then asks /api/profile whether that user is an admin or a viewer.
 * Any client component can read the result with useContext(AuthContext).
 * The output is { session, role, isAdmin }; session is null when nobody is logged in.
 */

import { createContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// ---------- The context and its default value ----------
export const AuthContext = createContext({
  session: null,
  role: "guest",
  isAdmin: false,
});

// ---------- The provider: the session and role live here ----------
const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [roleInfo, setRoleInfo] = useState({ userId: null, role: "viewer" });

  // Supabase calls this straight away with the current session, then on every log-in and log-out
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
    });

    // Stop listening when the provider goes away
    return () => data.subscription.unsubscribe();
  }, []);

  // Each time the session changes, ask the API route for this user's role
  useEffect(() => {
    if (!session) return;

    let isActive = true;

    fetch("/api/profile", {
      headers: { Authorization: "Bearer " + session.access_token },
    })
      .then((response) => response.json())
      .then((body) => {
        if (isActive) {
          setRoleInfo({ userId: session.user.id, role: body.role === "admin" ? "admin" : "viewer" });
        }
      })
      .catch(() => {
        // If the role cannot be checked, treat the user as a viewer (the safe choice)
        if (isActive) setRoleInfo({ userId: session.user.id, role: "viewer" });
      });

    return () => {
      isActive = false;
    };
  }, [session]);

  // ---------- Work out the role for the current session ----------
  let role = "guest";
  if (session) {
    role = roleInfo.userId === session.user.id ? roleInfo.role : "viewer";
  }

  return (
    <AuthContext value={{ session, role, isAdmin: role === "admin" }}>
      {children}
    </AuthContext>
  );
};

export default AuthProvider;

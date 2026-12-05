"use client";

/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This component shows who is logged in, on the right side of the navbar.
 * It takes no props; it reads the session and role from AuthContext.
 * When nobody is logged in, it shows a Log in link to the /login page.
 * When someone is logged in, it shows their email, their role and a Log out button.
 * The output updates by itself, because onAuthStateChange changes the session.
 */

import { useContext } from "react";
import Link from "next/link";
import { AuthContext } from "./AuthProvider";
import { supabase } from "@/lib/supabase";
import styles from "./AuthStatus.module.css";

export default function AuthStatus() {
  const { session, isAdmin } = useContext(AuthContext);

  // Log out: AuthProvider sets the session to null and every component redraws
  const handleLogOut = async () => {
    await supabase.auth.signOut();
  };

  // Nobody logged in
  if (!session) {
    return (
      <Link href="/login" className={styles.logInLink}>
        Log in
      </Link>
    );
  }

  // Someone logged in
  return (
    <div className={styles.status}>
      <span className={styles.email}>{session.user.email}</span>
      <span className={isAdmin ? styles.adminBadge : styles.viewerBadge}>
        {isAdmin ? "Admin" : "Viewer"}
      </span>
      <button type="button" onClick={handleLogOut} className={styles.logOutButton}>
        Log out
      </button>
    </div>
  );
}

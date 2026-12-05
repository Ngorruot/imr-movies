"use client";

/*
 * Author: kwan
 * Date: December 4, 2026
 * Description:
 * This form lets IMR staff log in, or make a new account, with an email and password.
 * Its inputs are the two fields, checked by loginSchema through React Hook Form.
 * Log in calls supabase.auth.signInWithPassword; Sign up calls supabase.auth.signUp,
 * and every new account starts as a viewer until an admin role is set in the database.
 * Supabase's error message is shown under the form if anything goes wrong.
 * The output is a logged-in user, who is sent back to the movie list.
 */

import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthContext } from "./AuthProvider";
import { supabase } from "@/lib/supabase";
import { loginSchema } from "@/schemas/login";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
  const router = useRouter();
  const { session, isAdmin } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  // ----- Log in to an account that exists -----
  const onLogIn = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signInWithPassword(data);
    if (error) {
      setServerError(error.message);
      return;
    }
    router.push("/");
  };

  // ----- Make a new account (with Confirm email off, this logs in too) -----
  const onSignUp = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signUp(data);
    if (error) {
      setServerError(error.message);
      return;
    }
    router.push("/");
  };

  // ----- Already logged in -----
  if (session) {
    return (
      <section className={styles.card}>
        <h1>You are logged in</h1>
        <p>
          Logged in as {session.user.email} ({isAdmin ? "Admin" : "Viewer"}).
        </p>
        <Link href="/" className={styles.button}>
          Go to movies
        </Link>
      </section>
    );
  }

  // ----- The form -----
  return (
    <section className={styles.card}>
      <h1>Log in</h1>
      <p>Admins can add, edit and delete movies. Viewers can browse the collection.</p>

      <form onSubmit={handleSubmit(onLogIn)} className={styles.form} noValidate>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="email" {...register("email")} />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password && <p className={styles.error}>{errors.password.message}</p>}

        {serverError && <p className={styles.error}>{serverError}</p>}

        <button type="submit" className={styles.button} disabled={isSubmitting}>
          Log in
        </button>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={handleSubmit(onSignUp)}
          disabled={isSubmitting}
        >
          Sign up
        </button>
      </form>
    </section>
  );
}

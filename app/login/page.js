/* Author: kwan
 * Date: December 4, 2026
 * Description:
 * This page answers the /login address.
 * It takes no input of its own.
 * It shows the LoginForm component, which does the logging in and signing up.
 * Keeping the page this small means the form can be reused or moved later.
 * The output is the log-in page of the IMR website.
 */

import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Log in | IMR Movies",
};

export default function LoginPage() {
  return <LoginForm />;
}

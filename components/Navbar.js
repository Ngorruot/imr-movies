
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This component creates the navigation bar for the IMR website.
 * It uses static navigation links and the company name as inputs.
 * It organizes the links into a horizontal navigation menu.
 * Users can navigate to different sections of the website.
 * The output is a reusable navigation bar.
 *
 * Updated by kwan, December 4, 2026:
 * added the AuthStatus component (sign in, sign out and the user's role),
 * and pointed the Movies link at /#movies so it also works from the sign-in page.
 */
import Link from "next/link";
import AuthStatus from "./AuthStatus";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* Company logo */}
      <div className="logo">
        IMR<span>Movies</span>
      </div>

      {/* Navigation links */}
      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/#movies">Movies</Link>
        <a href="#contact">Contact</a>
      </div>

      {/* Sign-in status */}
      <AuthStatus />

    </nav>
  );
}

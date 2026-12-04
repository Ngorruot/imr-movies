
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This component creates the navigation bar for the IMR website.
 * It uses static navigation links and the company name as inputs.
 * It organizes the links into a horizontal navigation menu.
 * Users can navigate to different sections of the website.
 * The output is a reusable navigation bar.
 */
import Link from "next/link";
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
        <a href="#movies">Movies</a>
        <a href="#contact">Contact</a>
      </div>

    </nav>
  );
}
